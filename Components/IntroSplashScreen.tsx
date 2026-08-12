"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Play, Lock, Sparkles, ShieldCheck, Cpu } from "lucide-react";
import MaintenAIQLogo from "./MaintenAIQLogo";

interface IntroSplashScreenProps {
  onEnterApp: () => void;
  onGoToLogin: () => void;
}

export default function IntroSplashScreen({ onEnterApp, onGoToLogin }: IntroSplashScreenProps) {
  const [phase, setPhase] = useState<1 | 2 | 3>(1);

  useEffect(() => {
    // Sequence timer: Phase 1 (0-1.2s) -> Phase 2 (1.2s-2.4s) -> Phase 3 (Interactive Controls Ready)
    const t1 = setTimeout(() => setPhase(2), 1200);
    const t2 = setTimeout(() => setPhase(3), 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-slate-100 flex flex-col items-center justify-center px-6 overflow-hidden font-sans select-none">
      
      {/* Background Animated Neon Particles & Aura */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/30 via-slate-950 to-slate-950 pointer-events-none"></div>
      <div className="absolute w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[140px] animate-pulse pointer-events-none"></div>
      <div className="absolute w-[400px] h-[400px] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none bottom-10 right-10"></div>

      {/* Intro Container */}
      <div className="max-w-2xl w-full text-center relative z-10 space-y-8">
        
        {/* PHASE 1: LOGO ANIMATION REVEAL */}
        <div className={`transition-all duration-1000 transform ${phase >= 1 ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}>
          <div className="inline-block p-4 rounded-3xl bg-slate-900/80 border border-cyan-500/40 shadow-2xl shadow-cyan-500/30 backdrop-blur-2xl animate-glow">
            <MaintenAIQLogo size="xl" />
          </div>
        </div>

        {/* PHASE 2: BRAND INTRO & TAGLINE REVEAL */}
        <div className={`space-y-3 transition-all duration-1000 delay-300 transform ${phase >= 2 ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Industrial GenAI Telemetry Engine v2.5</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
            Mainten<span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">AIQ</span>
          </h1>

          <p className="text-sm sm:text-base text-cyan-400 font-mono tracking-[0.25em] uppercase font-bold">
            PREDICT. PREVENT. PERFORM.
          </p>

          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto leading-relaxed pt-2">
            Next-Generation Thermodynamic Anomaly Detection, Machine Learning RUL Risk Scoring, and Gemini AI Root Cause Analysis.
          </p>
        </div>

        {/* PHASE 3: INTERACTIVE ENTRY BUTTON OPTIONS */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 transition-all duration-1000 delay-500 transform ${phase >= 3 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
          <button
            onClick={onEnterApp}
            className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black px-8 py-4 rounded-2xl text-sm flex items-center justify-center gap-3 transition shadow-xl shadow-cyan-500/25 transform hover:scale-[1.03]"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>Launch Free App (Instant Demo)</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onGoToLogin}
            className="w-full sm:w-auto bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold px-7 py-4 rounded-2xl text-sm flex items-center justify-center gap-2 transition"
          >
            <Lock className="w-4 h-4 text-cyan-400" />
            <span>Engineer Login Portal</span>
          </button>
        </div>

        {/* Footer Security Note */}
        <div className={`text-[11px] text-slate-500 flex items-center justify-center gap-2 pt-6 border-t border-slate-900 transition-opacity duration-1000 ${phase >= 3 ? "opacity-100" : "opacity-0"}`}>
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>100% Free Out of the Box • Zero Configuration Required</span>
        </div>

      </div>
    </div>
  );
}
