"use client";

import { CheckCircle2, AlertTriangle, Info, XCircle, X } from "lucide-react";
import { Toast } from "@/types";

interface ToastProps {
  toasts: Toast[];
  onDismiss: (id: string) => void;
}

export default function ToastNotification({ toasts, onDismiss }: ToastProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto p-4 rounded-xl border shadow-xl flex items-start justify-between gap-3 text-xs backdrop-blur-xl animate-in slide-in-from-bottom-3 duration-200 ${
            t.type === "success"
              ? "bg-slate-900/90 border-emerald-500/50 text-emerald-200"
              : t.type === "warning"
              ? "bg-slate-900/90 border-amber-500/50 text-amber-200"
              : t.type === "error"
              ? "bg-slate-900/90 border-rose-500/50 text-rose-200"
              : "bg-slate-900/90 border-cyan-500/50 text-cyan-200"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {t.type === "success" && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
            {t.type === "warning" && <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />}
            {t.type === "error" && <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
            {t.type === "info" && <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />}
            <span className="leading-snug">{t.message}</span>
          </div>

          <button
            onClick={() => onDismiss(t.id)}
            className="text-slate-400 hover:text-white p-0.5 transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
