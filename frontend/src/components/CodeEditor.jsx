import { useState } from "react";
import Editor from "@monaco-editor/react";
import { useAI } from "../context/AIContext";

export default function CodeEditor() {
  const { code, setCode, loading } = useAI();
  const [copied, setCopied] = useState(false);

  const isGenerating = loading.generating;
  const isInitial = !code && !isGenerating;

  const handleCopy = async () => {
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  if (isInitial) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <p>Generate UI to see code here...</p>
      </div>
    );
  }

  return (
    <div className="relative h-full">
      
      {code && (
        <button
          onClick={handleCopy}
          className="cursor-pointer absolute top-3 right-3 z-10 bg-gray-800 text-white text-sm px-3 py-1 rounded hover:bg-gray-700 transition"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      )}

      {code && (
        <Editor
          height="100%"
          defaultLanguage="javascript"
          value={code}
          onChange={(value) => setCode(value || "")}
          options={{
            readOnly: loading.generating,
            minimap: { enabled: false },
            fontSize: 14,
            wordWrap: "on",
            formatOnPaste: true,
            formatOnType: true,
          }}
        />
      )}

      {isGenerating && (
        <div className="absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center">
          <p className="text-gray-700 font-medium">Generating UI...</p>
        </div>
      )}
    </div>
  );
}