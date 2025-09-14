import { useState } from "react";
import { Mic, Plus, SlidersHorizontal } from "lucide-react";

export default function GeminiUI() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]); 
  const [loading, setLoading] = useState(false); // ✅ Track loading state

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true); // start thinking animation

    try {
      const res = await fetch("http://localhost:5000/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: userMessage.content }),
      });

      const data = await res.json();

      const formatted = formatResponse(data.reply);

      const botMessage = { role: "ai", content: formatted };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "⚠️ Error fetching response." },
      ]);
    } finally {
      setLoading(false); // stop animation
    }
  };

  const formatResponse = (text) => {
    if (!text) return "";
    let cleaned = text;
    cleaned = cleaned.replace(/^\s*[\*\-\+]\s?/gm, ""); 
    cleaned = cleaned.replace(/`+/g, ""); 
    cleaned = cleaned.replace(/^(.*?):/gm, "<strong>$1:</strong>");
    cleaned = cleaned.replace(/\n{2,}/g, "</p><p>");
    cleaned = `<p>${cleaned.replace(/\n/g, "<br/>")}</p>`;
    return cleaned;
  };

  return (
    <div className="flex flex-col h-screen bg-[#1e1e1e] text-white">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <div className="text-lg font-semibold">ask you want to know</div>
        <div className="flex items-center gap-2">
          <span className="bg-gray-700 px-2 py-1 rounded text-sm">
            ask you want
          </span>
          <button className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-md text-sm"></button>
          <div className="w-8 h-8 rounded-full bg-gray-500"></div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`max-w-xl px-4 py-3 rounded-2xl ${
              msg.role === "user"
                ? "bg-blue-600 text-white self-end ml-auto"
                : "bg-gray-700 text-gray-200"
            }`}
          >
            {msg.role === "ai" ? (
              <div
                className="leading-relaxed space-y-2"
                dangerouslySetInnerHTML={{ __html: msg.content }}
              />
            ) : (
              msg.content
            )}
          </div>
        ))}

        {/* ✅ Thinking animation */}
        {loading && (
          <div className="max-w-xs px-4 py-3 rounded-2xl bg-gray-700 text-gray-200 animate-pulse">
            <span className="flex gap-1">
              <span className="animate-bounce">●</span>
              <span className="animate-bounce delay-150">●</span>
              <span className="animate-bounce delay-300">●</span>
            </span>
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="p-4 border-t border-gray-800">
        <div className="w-full max-w-3xl mx-auto bg-[#2a2a2a] rounded-2xl px-4 py-3 flex items-center shadow-lg border border-gray-700">
          <Plus size={20} className="text-gray-400 mr-2 cursor-pointer" />
          <input
            type="text"
            placeholder="Ask chatbot"
            className="flex-1 bg-transparent outline-none text-gray-200 placeholder-gray-500"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <SlidersHorizontal size={20} className="text-gray-400 mx-2 cursor-pointer" />
          <Mic size={20} className="text-gray-400 cursor-pointer hover:text-white" onClick={handleSend} />
        </div>
      </div>
    </div>
  );
}
