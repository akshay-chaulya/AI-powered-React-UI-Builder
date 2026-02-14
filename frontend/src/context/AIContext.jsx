import { createContext, useContext, useState } from "react";
import prettier from "prettier/standalone";
import parserBabel from "prettier/plugins/babel";
import parserEstree from "prettier/plugins/estree";

const AIContext = createContext();

export const AIProvider = ({ children }) => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Describe the UI you want to generate.",
    },
  ]);

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState({
    planning: false,
    generating: false,
    reviewing: false,
  });

  const [error, setError] = useState(null);

  const handleMessage = (role, content) => {
    setMessages((prev) => [...prev, { role, content }]);
  };

  // 🔹 Planner
  const runPlanner = async (prompt) => {
    try {
      setLoading((prev) => ({ ...prev, planning: true }));
      setError(null);

      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/planner`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const { plan } = await res.json();
      return plan;
    } catch {
      setError("Planner failed");
    } finally {
      setLoading((prev) => ({ ...prev, planning: false }));
    }
  };

  // 🔹 Generator
  const runGenerator = async (plan) => {
    try {
      setLoading((prev) => ({ ...prev, generating: true }));
      setError(null);

      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/generate-ui`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan }),
        },
      );

      const { code } = await res.json();
      const formatted = await prettier.format(code, {
        parser: "babel",
        plugins: [parserBabel, parserEstree],
        tabWidth: 2,
        singleQuote: false,
      });
      setCode(formatted);
      return formatted;
    } catch {
      setError("Generator failed");
    } finally {
      setLoading((prev) => ({ ...prev, generating: false }));
    }
  };

  // 🔹 Review / Repair
  const runReview = async ({
    action = "review",
    codeToUse,
    errorMessage,
    generatedCode,
  } = {}) => {
    try {
      setLoading((prev) => ({ ...prev, reviewing: true }));
      setError(null);

      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/review-code`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            code: codeToUse || generatedCode || code,
            action,
            error: errorMessage,
          }),
        },
      );

      const data = await res.json();

      if (action === "repair" && data.fixedCode) {
        setCode(data.fixedCode);
        return data.fixedCode;
      }

      if (data.review) {
        handleMessage("assistant", data.review);
      }
    } catch {
      setError("Review failed");
    } finally {
      setLoading((prev) => ({ ...prev, reviewing: false }));
    }
  };

  const resetAll = () => {
    setCode("");
    setError(null);
  };

  return (
    <AIContext.Provider
      value={{
        messages,
        handleMessage,
        code,
        setCode,
        loading,
        error,
        runPlanner,
        runGenerator,
        runReview,
        resetAll,
      }}
    >
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => useContext(AIContext);
