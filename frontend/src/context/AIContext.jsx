import { createContext, useContext, useState } from "react";

const AIContext = createContext();

export const AIProvider = ({ children }) => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Describe the UI you want to generate.",
    },
  ]);
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");

  const [loading, setLoading] = useState({
    planning: false,
    generating: false,
    reviewing: false,
  });
  const [error, setError] = useState(null);

  const handleMessage = (role, content) => {
    const newMessage = { role, content };
    setMessages((prev) => [...prev, newMessage]);
  };

  const runPlanner = async (prompt) => {
    try {
      setLoading((prev) => ({ ...prev, planning: true }));
      setError(null);

      const res = await fetch("http://localhost:5000/api/planner", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const {plan} = await res.json();
      return plan;
    } catch (err) {
      setError("Planner failed");
    } finally {
      setLoading((prev) => ({ ...prev, planning: false }));
    }
  };

  const runGenerator = async (plan) => {
    try {
      setLoading((prev) => ({ ...prev, generating: true }));
      setError(null);

      const res = await fetch("http://localhost:5000/api/generate-ui", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ plan }),
      });

      const {code} = await res.json();
      setCode(code);
    } catch (err) {
      setError("Generator failed");
    } finally {
      setLoading((prev) => ({ ...prev, generating: false }));
    }
  };

  const runReview = async () => {
    try {
      setLoading((prev) => ({ ...prev, reviewing: true }));
      setError(null);

      const res = await fetch("http://localhost:5000/api/review-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      const {review} = await res.json();
      handleMessage("assistant", review);
    } catch (err) {
      setError("Review failed");
    } finally {
      setLoading((prev) => ({ ...prev, reviewing: false }));
    }
  };

  const resetAll = () => {
    setCode("");
    setReview("");
    setError(null);
  };

  return (
    <AIContext.Provider
      value={{
        messages,
        handleMessage,
        code,
        setCode,
        review,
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
