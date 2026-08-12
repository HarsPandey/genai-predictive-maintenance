"use client";

import { Cpu, Key, Database, RefreshCw, CheckCircle2, ShieldAlert, LayoutDashboard, Sliders, LogOut, User as UserIcon, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ViewMode } from "@/types";
import MaintenAIQLogo from "./MaintenAIQLogo";
import { useTheme, ThemeMode } from "@/context/ThemeContext";
import { Sun, Moon, Zap as ZapIcon } from "lucide-react";

interface HeaderProps {
  hasApiKey: boolean;
  onOpenApiKeyModal: () => void;
  onLoadSampleData: () => void;
  onOpenManualEntry: () => void;
  onResetData: () => void;
  recordCount: number;
  viewMode: ViewMode;
  onToggleViewMode: (mode: ViewMode) => void;
}

export default function Header({
  hasApiKey,
  onOpenApiKeyModal,
  onLoadSampleData,
  onOpenManualEntry,
  onResetData,
  recordCount,
  viewMode,
  onToggleViewMode,
}: HeaderProps) {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800 px-6 py-3.5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Identity & View Mode Switcher */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <MaintenAIQLogo size="sm" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                  MaintenAIQ
                </h1>
                <span className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-block">
                  Enterprise GenAI
                </span>
              </div>
              <p className="text-[10px] text-cyan-400 font-mono tracking-wider uppercase font-semibold hidden sm:block">
                Predict. Prevent. Perform.
              </p>
            </div>
          </div>

          {/* View Mode Pills (Landing Page vs Dashboard vs Guided Pipeline) */}
          <div className="bg-slate-900 border border-slate-800 p-1 rounded-xl flex items-center gap-1 ml-2">
            <button
              onClick={() => onToggleViewMode("landing")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                viewMode === "landing"
                  ? "bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>

            <button
              onClick={() => onToggleViewMode("dashboard")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                viewMode === "dashboard"
                  ? "bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => onToggleViewMode("pipeline")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                viewMode === "pipeline"
                  ? "bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Guided Pipeline</span>
            </button>
          </div>
        </div>

        {/* User Profile, Theme Switcher & Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          
          {/* Manual Telemetry Entry Button */}
          <button
            onClick={onOpenManualEntry}
            className="bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
            title="Manually input sensor readings for custom testing"
          >
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span>Manual Entry</span>
          </button>
          
          {/* Theme Selector (Dark, Light, Custom Cyberpunk) */}
          <div className="bg-slate-900 border border-slate-800 p-1 rounded-xl flex items-center gap-1">
            <button
              onClick={() => setTheme("dark")}
              className={`p-1.5 rounded-lg text-xs transition ${
                theme === "dark" ? "bg-slate-800 text-cyan-400 border border-cyan-500/30" : "text-slate-400 hover:text-white"
              }`}
              title="Dark Theme"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme("light")}
              className={`p-1.5 rounded-lg text-xs transition ${
                theme === "light" ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" : "text-slate-400 hover:text-white"
              }`}
              title="Light Theme"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme("custom")}
              className={`p-1.5 rounded-lg text-xs transition ${
                theme === "custom" ? "bg-purple-500/20 text-purple-300 border border-purple-500/40" : "text-slate-400 hover:text-white"
              }`}
              title="Cyberpunk Neon Theme"
            >
              <ZapIcon className="w-3.5 h-3.5" />
            </button>
          </div>
          
          {/* Quick Load Sample Data */}
          <button
            onClick={onLoadSampleData}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
            title="Load 25 realistic sensor telemetry rows"
          >
            <Database className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Sample Dataset</span>
          </button>

          {/* Reset */}
          {recordCount > 0 && (
            <button
              onClick={onResetData}
              className="bg-slate-900 hover:bg-rose-950/50 border border-slate-800 hover:border-rose-800/50 text-slate-400 hover:text-rose-300 px-2.5 py-1.5 rounded-xl text-xs flex items-center gap-1 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span> ({recordCount})
            </button>
          )}

          {/* API Key Modal Button */}
          <button
            onClick={onOpenApiKeyModal}
            className="bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition border"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Free AI Active</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          </button>

          {/* User Profile & Logout */}
          {user && (
            <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
              <div className="hidden lg:block text-right">
                <div className="text-xs font-bold text-white leading-none">{user.name}</div>
                <div className="text-[10px] text-cyan-400 font-mono mt-0.5">{user.role}</div>
              </div>

              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold text-xs shadow-md">
                {user.name.charAt(0)}
              </div>

              <button
                onClick={logout}
                className="bg-slate-900 hover:bg-rose-950/60 border border-slate-800 text-slate-400 hover:text-rose-300 p-2 rounded-xl transition"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
