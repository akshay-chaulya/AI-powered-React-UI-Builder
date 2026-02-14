import { useEffect, useRef, useState } from "react";
import { useAI } from "../context/AIContext";

export default function ChatPanel() {
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const {
    messages,
    handleMessage,
    loading,
    runPlanner,
    runGenerator,
    runReview,
  } = useAI();

  const isLoading =
    loading?.planning || loading?.generating || loading?.reviewing;

  // Auto scroll to bottom when new message added
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    handleMessage("user", input);

    // AI calls
    const plan = await runPlanner(input);
    setInput("");
    const generatedCode = await runGenerator(plan);
    await runReview({ generatedCode });
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`max-w-[80%] p-3 rounded-lg text-sm ${
              msg.role === "user"
                ? "bg-blue-600 text-white ml-auto"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {msg.content}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSend} className="p-3 border-t flex gap-2">
        <input
          disabled={isLoading}
          type="text"
          placeholder="Describe your UI..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          disabled={isLoading}
          type="submit"
          className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition"
        >
          {isLoading ? "Generating..." : "Generate"}
        </button>
      </form>
    </div>
  );
}
