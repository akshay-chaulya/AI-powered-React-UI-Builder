import Editor from "@monaco-editor/react";
import { useAI } from "../context/AIContext";

export default function CodeEditor() {
  const { code, setCode, loading } = useAI();

  const isGenerating = loading.generating;
  const isInitial = !code && !isGenerating;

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
        <Editor
          height="100%"
          defaultLanguage="javascript"
          value={code}
          onChange={(value) => setCode(value || "")}
          options={{
            readOnly: loading.generating,
            minimap: { enabled: false },
            fontSize: 14,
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
