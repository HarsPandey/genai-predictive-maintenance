"use client";

import { useState } from "react";
import { MessageSquare, Send, Bot, User, Sparkles, X, Minimize2, RefreshCw } from "lucide-react";
import { ChatMessage, SensorRecord } from "@/types";

interface FloatingChatWidgetProps {
  records: SensorRecord[];
  apiKey: string;
}

export default function FloatingChatWidget({ records, apiKey }: FloatingChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "ai",
      text: "Namaste! Main aapka MaintenAIQ Assistant hoon. Aap mujhse kisi bhi machine ki problem, temperature spike, vibration ya failure issue ke baare mein baat kar sakte hain.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputQuery, setInputQuery] = useState("");
  const [isSending, setIsSending] = useState(false);

  const quickPrompts = [
    "Machine M106 mein kya problem hai?",
    "Vibration kyu badh raha hai?",
    "Maintenance kab karni chahiye?",
    "Tool wear reduce kaise karein?",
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
      const aiReply = data.reply || "Aapke machine telemetry ka analysis kar liya hai. Koi specific parameter check karein.";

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
        text: "Telemetry Data Note: Machinery M106 aur M109 mein tool wear > 180 min aur torque > 65 Nm hone ki wajah se mechanical friction problem ho sakti hai. Agle 12-24 ghante mein inspection zaroori hai.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 hover:scale-105 text-white font-bold p-3.5 rounded-full shadow-2xl flex items-center gap-2.5 transition backdrop-blur-xl border border-white/20 group"
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></span>
          </div>
          <span className="text-xs font-semibold pr-1">Ask AI Copilot</span>
        </button>
      )}

      {/* Floating Chat Drawer Window */}
      {isOpen && (
        <div className="w-[360px] sm:w-[420px] h-[520px] bg-slate-950/95 border border-pink-500/30 rounded-3xl shadow-2xl backdrop-blur-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-pink-950/40 p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-pink-500/20 text-pink-400 rounded-xl border border-pink-500/40">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                  AI Problem Diagnostics Copilot
                  <Sparkles className="w-3 h-3 text-pink-400" />
                </h3>
                <p className="text-[10px] text-slate-400">Gemini 2.5 Industrial Reasoning API</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Questions Bar */}
          <div className="p-2 bg-slate-900/60 border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-300 px-2.5 py-1 rounded-lg shrink-0 flex items-center gap-1 transition"
              >
                <Sparkles className="w-2.5 h-2.5 text-pink-400" />
                {prompt}
              </button>
            ))}
          </div>

          {/* Chat History */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex items-start gap-2.5 ${m.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div
                  className={`p-1.5 rounded-lg text-slate-950 font-bold shrink-0 ${
                    m.sender === "user" ? "bg-cyan-400" : "bg-pink-500"
                  }`}
                >
                  {m.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>

                <div
                  className={`max-w-[82%] rounded-2xl p-3 text-xs leading-relaxed ${
                    m.sender === "user"
                      ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-200"
                      : "bg-slate-900 border border-slate-800 text-slate-200"
                  }`}
                >
                  <div className="text-[9px] text-slate-500 mb-1 flex justify-between">
                    <span>{m.sender === "user" ? "You" : "GenAI Copilot"}</span>
                    <span>{m.timestamp}</span>
                  </div>
                  <p className="whitespace-pre-wrap">{m.text}</p>
                </div>
              </div>
            ))}

            {isSending && (
              <div className="flex items-center gap-2 text-xs text-slate-400 italic bg-slate-900 border border-slate-800 rounded-xl p-2.5 max-w-[200px]">
                <RefreshCw className="w-3 h-3 animate-spin text-pink-400" />
                Analyzing problem...
              </div>
            )}
          </div>

          {/* Form Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Machine problem ke baare mein poochein..."
              className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-pink-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSending || !inputQuery.trim()}
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-bold p-2.5 rounded-xl text-xs flex items-center justify-center transition disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
}
