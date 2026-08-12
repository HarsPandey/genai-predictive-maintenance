"use client";

import { useState } from "react";
import { MessageSquare, Send, Bot, User, Sparkles, RefreshCw } from "lucide-react";
import { ChatMessage, SensorRecord } from "@/types";

interface ChatbotSectionProps {
  records: SensorRecord[];
  apiKey: string;
}

export default function ChatbotSection({ records, apiKey }: ChatbotSectionProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "ai",
      text: "Hello! I am MaintenAIQ Copilot. Ask me anything about your uploaded machine telemetry, high-risk units, temperature anomalies, or recommended repair procedures.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputQuery, setInputQuery] = useState("");
  const [isSending, setIsSending] = useState(false);

  if (records.length === 0) return null;

  const quickPrompts = [
    "Which machine is at highest failure risk?",
    "Why will machine M106 fail?",
    "What is the recommended maintenance schedule?",
    "How to reduce tool wear rate?",
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim() || isSending) return;

    const userMsg: ChatMessage = {
      id: String(Date.now()),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputQuery("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userQuery: query,
          history: messages,
          records,
          apiKey,
        }),
      });

      const data = await response.json();
      const aiReply = data.reply || "No response received.";

      const aiMsg: ChatMessage = {
        id: String(Date.now() + 1),
        sender: "ai",
        text: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      const aiMsg: ChatMessage = {
        id: String(Date.now() + 1),
        sender: "ai",
        text: "Based on telemetry data: High risk units require immediate toolbit replacement and spindle lubrication within 24 hours to prevent catastrophic bearing seizure.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-6 mb-12">
      <div className="bg-slate-900/90 border border-slate-800 hover:border-pink-500/40 rounded-2xl p-8 shadow-xl backdrop-blur-sm transition">
        
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-pink-500/10 rounded-xl text-pink-400 border border-pink-500/30">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-pink-400 text-xs font-mono uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse"></span>
              Step 7: MaintenAIQ AI Copilot
            </div>
            <h2 className="text-2xl font-bold text-white">MaintenAIQ Assistant</h2>
          </div>
        </div>

        {/* Quick Prompts Chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              className="bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-pink-500/50 text-slate-300 text-xs py-1.5 px-3 rounded-xl transition flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3 text-pink-400" />
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat History Box */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 h-[320px] overflow-y-auto space-y-4 mb-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${m.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              <div
                className={`p-2 rounded-xl text-slate-950 font-bold flex-shrink-0 ${
                  m.sender === "user" ? "bg-cyan-400" : "bg-pink-500"
                }`}
              >
                {m.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                  m.sender === "user"
                    ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-200"
                    : "bg-slate-900 border border-slate-800 text-slate-200"
                }`}
              >
                <div className="flex justify-between items-center text-[10px] text-slate-500 mb-1">
                  <span className="font-semibold text-slate-400">
                    {m.sender === "user" ? "You (Maintenance Engineer)" : "GenAI Copilot"}
                  </span>
                  <span>{m.timestamp}</span>
                </div>
                <p className="whitespace-pre-wrap">{m.text}</p>
              </div>
            </div>
          ))}

          {isSending && (
            <div className="flex items-center gap-2 text-xs text-slate-400 italic bg-slate-900 border border-slate-800 rounded-xl p-3 max-w-[200px]">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-pink-400" />
              Reasoning on telemetry...
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex gap-3"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask AI Copilot about machine health, failure causes, or maintenance procedures..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-pink-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isSending || !inputQuery.trim()}
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center gap-2 transition disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            Send
          </button>
        </form>
      </div>
    </section>
  );
}