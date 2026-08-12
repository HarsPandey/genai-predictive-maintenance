"use client";

import { Cpu, ArrowRight, ShieldCheck, Zap, Sparkles, Activity, CheckCircle2, Database, MessageSquare, BarChart2, Lock, Star, ChevronRight, Play } from "lucide-react";
import MaintenAIQLogo from "./MaintenAIQLogo";

interface LandingPageProps {
  onGoToLogin: () => void;
  onGoToDashboard: () => void;
}

export default function LandingPage({ onGoToLogin, onGoToDashboard }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-hidden">
      
      {/* Background Glowing Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-cyan-500/15 via-blue-600/10 to-transparent blur-[140px] pointer-events-none rounded-full"></div>
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-600/10 blur-[120px] pointer-events-none rounded-full"></div>

      {/* Top Navbar */}
      <nav className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MaintenAIQLogo size="sm" />
            <div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                MaintenAIQ
              </span>
              <div className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase font-semibold">
                Predict. Prevent. Perform.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onGoToLogin}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold px-4 py-2 rounded-xl transition flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Engineer Sign In</span>
            </button>

            <button
              onClick={onGoToDashboard}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs px-5 py-2 rounded-xl transition shadow-lg shadow-cyan-500/20 flex items-center gap-2"
            >
              <span>Launch Free Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 pb-20 px-6 max-w-6xl mx-auto text-center relative z-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-6 shadow-inner">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
          <span>Industrial Telemetry & Thermodynamic Intelligence Engine v2.5</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.1]">
          Predict Machine Failures <br />
          <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
            Before Breakdown Occurs
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-slate-300 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed">
          <strong>MaintenAIQ</strong> empowers plant engineers to validate sensor telemetry health, train machine learning failure models, generate instant Gemini GenAI root-cause diagnostics, and converse with an AI Copilot in real-time.
        </p>

        {/* CTA Button Group */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onGoToDashboard}
            className="bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black px-8 py-4 rounded-2xl text-sm sm:text-base flex items-center gap-3 transition shadow-xl shadow-cyan-500/25 transform hover:scale-[1.03]"
          >
            <Play className="w-5 h-5 fill-slate-950" />
            <span>Launch Free Instant App</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={onGoToLogin}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold px-7 py-4 rounded-2xl text-sm sm:text-base flex items-center gap-2.5 transition"
          >
            <Lock className="w-4 h-4 text-cyan-400" />
            <span>Engineer Login Portal</span>
          </button>
        </div>

        {/* Highlight Bullets */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>100% Free Out of the Box</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span>No Credit Card Required</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span>Gemini 2.5 Flash API Enabled</span>
          </div>
        </div>

        {/* Dashboard Live Demo Interactive Card Showcase */}
        <div className="mt-16 bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl text-left relative overflow-hidden transition">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-800/80 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-xs font-mono text-slate-400 ml-2">maintenaiq.industrial-ai.app</span>
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Live Telemetry Monitoring Active
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="text-[11px] text-slate-400 uppercase font-mono mb-1">Gas Turbine T-800</div>
              <div className="text-2xl font-bold text-amber-400 font-mono">72% Health</div>
              <div className="text-[11px] text-slate-500 mt-1">Tool Wear: 184 min • Torque: 58 Nm</div>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="text-[11px] text-slate-400 uppercase font-mono mb-1">Hydraulic Pump H-404</div>
              <div className="text-2xl font-bold text-emerald-400 font-mono">94% Health</div>
              <div className="text-[11px] text-slate-500 mt-1">Normal Operating Range</div>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="text-[11px] text-slate-400 uppercase font-mono mb-1">Air Compressor C-200</div>
              <div className="text-2xl font-bold text-rose-400 font-mono">48% Critical</div>
              <div className="text-[11px] text-slate-500 mt-1">Vibration: 2.8 mm/s • High Risk</div>
            </div>
          </div>
        </div>

      </section>

      {/* Feature Grid */}
      <section className="py-16 px-6 max-w-6xl mx-auto border-t border-slate-800/80">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Built for High-Reliability Industrial Facilities
          </h2>
          <p className="mt-2 text-slate-400 text-sm">
            Complete end-to-end telemetry diagnostics, machine learning risk modeling, and GenAI root-cause reporting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition">
            <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl w-fit mb-4 border border-cyan-500/30">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">1. Telemetry Data Health Audit</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Upload raw industrial CSV sensor data. Automatically audit column types, missing values, duplicate rows, and statistical anomalies.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition">
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl w-fit mb-4 border border-purple-500/30">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">2. ML Risk & RUL Engine</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Calculate machine failure probabilities, identify top thermodynamic risk factors, and predict remaining useful life (RUL) hours.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition">
            <div className="p-3 bg-pink-500/10 text-pink-400 rounded-xl w-fit mb-4 border border-pink-500/30">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">3. Gemini GenAI & Copilot Chat</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Generate structured executive root-cause failure reports and chat directly with an AI Copilot in Hinglish or English about repairs.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section ($0 Free vs $99 Premier) */}
      <section className="py-16 px-6 max-w-5xl mx-auto border-t border-slate-800/80">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Simple Plans for Every Engineer
          </h2>
          <p className="mt-2 text-slate-400 text-sm">
            Start completely 100% FREE out of the box. Upgrade to Premier for Enterprise API scaling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Plan 1: 100% FREE Community Plan */}
          <div className="bg-slate-900/90 border border-cyan-500/50 rounded-3xl p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 bg-gradient-to-l from-cyan-500 to-blue-600 text-slate-950 font-black text-[10px] uppercase tracking-wider px-4 py-1 rounded-bl-xl">
              100% Free Out of Box
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">Community Free Plan</h3>
              <p className="text-xs text-slate-400 mt-1">Full access for individual engineers & plant operators</p>

              <div className="my-6">
                <span className="text-4xl font-black text-white">$0</span>
                <span className="text-xs text-emerald-400 font-bold ml-2">/ Forever Free</span>
              </div>

              <ul className="space-y-3 text-xs text-slate-300 my-6">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Full Access to all 8 Pipeline Steps</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Unlimited Sensor Telemetry CSV Ingestion</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>ML Predictive Risk & RUL Engine</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Gemini GenAI Root Cause Reports & AI Chat</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Executive PDF Report Export</span>
                </li>
              </ul>
            </div>

            <button
              onClick={onGoToDashboard}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-cyan-500/20"
            >
              <span>Start Free Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Plan 2: $99 Premier Enterprise Plan */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl relative flex flex-col justify-between hover:border-purple-500/50 transition">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">Premier Enterprise Plan</h3>
                <span className="bg-purple-500/10 border border-purple-500/30 text-purple-400 text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase">
                  Multi-Plant
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">For multi-facility plant networks & automated SCADA pipelines</p>

              <div className="my-6">
                <span className="text-4xl font-black text-white">$99</span>
                <span className="text-xs text-slate-400 ml-2">/ Month per Facility</span>
              </div>

              <ul className="space-y-3 text-xs text-slate-300 my-6">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Everything in Free Community Plan</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Real-Time SCADA & IoT Webhook Streaming</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Multi-Facility Telemetry Dashboard Aggregation</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Dedicated Reliability Engineer 24/7 Support</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Custom ISO 27001 Security Audit</span>
                </li>
              </ul>
            </div>

            <button
              onClick={onGoToLogin}
              className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition"
            >
              <span>Get Premier ($99/mo)</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-10 px-6 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <MaintenAIQLogo size="sm" />
            <span className="font-bold text-slate-300">MaintenAIQ</span>
            <span>— Industrial GenAI Telemetry Suite</span>
          </div>

          <div className="flex items-center gap-6">
            <button onClick={onGoToDashboard} className="hover:text-slate-300 transition">Free App</button>
            <button onClick={onGoToLogin} className="hover:text-slate-300 transition">Sign In</button>
          </div>

          <div>© 2026 MaintenAIQ Inc. All Rights Reserved.</div>
        </div>
      </footer>

    </div>
  );
}
