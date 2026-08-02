"use client";

import { useState } from "react";

type Message = {
  role: "user" | "ai";
  text: string;
};

type ChatBoxProps = {
  pdfText?: string;
};

export default function ChatBox({
  pdfText = "",
}: ChatBoxProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "👋 Hello! Upload your notes and ask me questions.",
    },
  ]);

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      text: input,
    };

    let aiResponse = "";

    if (!pdfText || pdfText.trim() === "") {
      aiResponse =
        "📄 Please upload a PDF first so I can answer questions from your notes.";
    } else {
      aiResponse =
        "📚 Based on your uploaded notes:\n\n" +
        pdfText.substring(0, 500) +
        (pdfText.length > 500 ? "..." : "");
    }

    const aiMessage: Message = {
      role: "ai",
      text: aiResponse,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      aiMessage,
    ]);

    setInput("");
  };

  return (
    <div className="bg-zinc-900 p-6 rounded-lg mt-8">
      <h2 className="text-2xl font-bold mb-4">
        🤖 AI Chat Assistant
      </h2>

      <div className="bg-zinc-800 rounded-lg p-4 h-96 overflow-y-auto mb-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`mb-4 ${
              message.role === "user"
                ? "text-right"
                : "text-left"
            }`}
          >
            <div
              className={`inline-block px-4 py-3 rounded-lg max-w-[80%] whitespace-pre-wrap ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-zinc-700 text-white"
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          placeholder="Ask a question..."
          className="flex-1 bg-zinc-800 border border-zinc-700 p-3 rounded-lg"
        />

        <button
          onClick={handleSend}
          className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}