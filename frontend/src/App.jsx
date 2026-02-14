import { useEffect } from "react";
import ChatPanel from "./components/ChatPanel";
import CodeEditor from "./components/CodeEditor";
import Preview from "./components/Preview";
import { useAI } from "./context/AIContext";
import { toast } from "react-toastify";

export default function App() {
  const { error } = useAI();

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* LEFT PANEL - CHAT */}
      <div className="w-1/4 border-r bg-white">
        <div className="h-full flex flex-col">
          <div className="p-3 border-b font-semibold bg-white">
            AI UI Generator
          </div>

          <ChatPanel />
        </div>
      </div>

      {/* MIDDLE PANEL - CODE EDITOR */}
      <div className="w-1/3 border-r">
        <div className="h-full flex flex-col">
          <div className="p-3 border-b font-semibold bg-white">
            Generated Code
          </div>

          <CodeEditor />
        </div>
      </div>

      {/* RIGHT PANEL - LIVE PREVIEW */}
      <div className="flex-1 bg-white">
        <div className="h-full flex flex-col">
          <div className="p-3 border-b font-semibold">Live Preview</div>

          <div className="flex-1 p-4 overflow-auto">
            <Preview />
          </div>
        </div>
      </div>
    </div>
  );
}
