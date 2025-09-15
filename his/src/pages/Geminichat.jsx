import { useState, useEffect, useRef } from "react";
import { Plus, Send } from "lucide-react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyAe-payAuUhPoXYtsT_Z3I_YXK5QgrQSB8");

export default function GeminiUI() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(userMessage.content);

      const botMessage = {
        role: "ai",
        content: formatResponse(result.response.text()),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "⚠️ Error fetching response." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formatResponse = (text) => {
    if (!text) return "";
    let cleaned = text.replace(/^\s*[\*\-\+]\s?/gm, "");
    cleaned = cleaned.replace(/`+/g, "");
    cleaned = cleaned.replace(/^(.*?):/gm, "<strong>$1:</strong>");
    cleaned = `<p>${cleaned.replace(/\n/g, "<br/>")}</p>`;
    return cleaned;
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg">
        <h1 className="text-lg font-bold">⚡ Smart Disaster Chatbot</h1>
        <div className="flex items-center gap-2">
          <span className="bg-white/20 px-2 py-1 rounded-lg text-sm">
            Online
          </span>
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 shadow-md"></div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-md text-sm sm:text-base ${
              msg.role === "user"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white self-end ml-auto"
                : "bg-[#1e293b] text-gray-100 border border-gray-700 self-start"
            }`}
          >
            {msg.role === "ai" ? (
              <div
                className="leading-relaxed"
                dangerouslySetInnerHTML={{ __html: msg.content }}
              />
            ) : (
              msg.content
            )}
          </div>
        ))}

        {/* Thinking animation */}
        {loading && (
          <div className="max-w-xs px-4 py-3 rounded-2xl bg-[#1e293b] border border-gray-700 text-gray-300 self-start shadow-md">
            <div className="flex space-x-1">
              <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-150"></span>
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-300"></span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="p-4 border-t border-gray-700 bg-[#111827]">
        <div className="flex items-center w-full max-w-3xl mx-auto bg-[#1f2937] rounded-full px-4 py-3 shadow-lg border border-gray-600">
          <Plus size={20} className="text-gray-400 mr-2 cursor-pointer" />
          <input
            type="text"
            placeholder="💬 Ask me anything..."
            className="flex-1 bg-transparent outline-none text-gray-200 placeholder-gray-500 text-sm sm:text-base"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="ml-2 flex items-center bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 rounded-full text-white font-semibold shadow hover:opacity-90 transition"
          >
            <Send size={18} className="mr-1" />
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
