import { LiveProvider, LivePreview, LiveError } from "react-live";
import * as UI from "./ui";
import { useAI } from "../context/AIContext";
import { validateCode } from "../utils/validateCode";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";

export default function Preview() {
  const { code, loading, runReview } = useAI();

  // 🔥 useRef instead of useState to prevent cascading re-renders
  const hasAttemptedFix = useRef(false);

  const { valid, error } = validateCode(code);

  // 🔥 Auto-repair logic
  useEffect(() => {
    if (!code) return;

    if (!valid && !hasAttemptedFix.current) {
      hasAttemptedFix.current = true;

      toast.warning("Auto fixing invalid JSX...");

      runReview({
        action: "repair",
        codeToUse: code,
        errorMessage: error,
      });
    }
  }, [code, valid, error, runReview]);

  // 🔥 Reset fix flag when code becomes valid again
  useEffect(() => {
    if (valid) {
      hasAttemptedFix.current = false;
    }
  }, [valid]);

  const isGenerating = loading.generating;
  const isInitial = !code && !isGenerating;

  return (
    <div className="relative h-full border rounded-lg p-4 bg-white">
      {/* Initial Placeholder */}
      {isInitial && (
        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
          <p>Preview will appear here...</p>
        </div>
      )}

      {/* Valid Code Preview */}
      {code && valid && (
        <LiveProvider code={code} scope={UI}>
          <LivePreview />
          <LiveError className="text-red-500 mt-2 text-sm" />
        </LiveProvider>
      )}

      {/* Invalid Code Display (Before Repair) */}
      {code && !valid && (
        <div style={{ padding: 16, color: "red" }}>
          <h3>⚠ Invalid JSX</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>{error}</pre>
        </div>
      )}

      {/* Generating Overlay */}
      {isGenerating && (
        <div className="absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center">
          <p className="text-gray-700 font-medium">
            Generating preview...
          </p>
        </div>
      )}
    </div>
  );
}