import { LiveProvider, LivePreview, LiveError } from "react-live";
import * as UI from "./ui";
import { useAI } from "../context/AIContext";

export default function Preview() {
  const { code, loading } = useAI();

  const isGenerating = loading.generating;
  const isInitial = !code && !isGenerating;

  return (
    <div className="relative h-full border rounded-lg p-4 bg-white">

      {isInitial && (
        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
          <p>Preview will appear here...</p>
        </div>
      )}

      {code && (
        <LiveProvider code={code} scope={UI}>
          <LivePreview />
          <LiveError className="text-red-500 mt-2 text-sm" />
        </LiveProvider>
      )}
      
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
