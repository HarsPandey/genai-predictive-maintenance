"use client";

import { useState } from "react";
import { Cpu, ShieldCheck, Lock, Mail, ArrowRight, Sparkles, Activity, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { User } from "@/types";
import MaintenAIQLogo from "./MaintenAIQLogo";

import { ArrowLeft } from "lucide-react";

interface LoginPageProps {
  onLoginSuccess?: () => void;
  onBack?: () => void;
}

export default function LoginPage({ onLoginSuccess, onBack }: LoginPageProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<User["role"]>("Maintenance Engineer");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      login(email, selectedRole);
      setIsSubmitting(false);
      if (onLoginSuccess) onLoginSuccess();
    }, 600);
  };

  const handleQuickDemo = (role: User["role"], demoEmail: string) => {
    setIsSubmitting(true);
    setTimeout(() => {
      login(demoEmail, role);
      setIsSubmitting(false);
      if (onLoginSuccess) onLoginSuccess();
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden font-sans">
      
      {/* Top Back Navigation */}
      {onBack && (
        <div className="absolute top-6 left-6 z-20">
          <button
            onClick={onBack}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-2 transition"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <span>Back to MaintenAIQ App</span>
          </button>
        </div>
      )}

      {/* Background Neon Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-600/20 via-blue-600/10 to-purple-600/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none"></div>

      {/* Container */}
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-xl relative z-10">
        
        {/* Left Side: Product Branding & Features */}
        <div className="flex flex-col justify-between space-y-6 p-2">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <MaintenAIQLogo size="lg" />
              <div>
                <h1 className="text-3xl font-black tracking-tight text-white">
                  Mainten<span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">AIQ</span>
                </h1>
                <p className="text-xs text-cyan-400 font-mono tracking-widest uppercase font-semibold">Predict. Prevent. Perform.</p>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
              AI-Powered Machine Reliability Platform
            </h2>
            <p className="mt-3 text-slate-400 text-xs md:text-sm leading-relaxed">
              Sign in to access real-time sensor telemetry diagnostics, machine learning failure models, and GenAI root cause reports.
            </p>
          </div>

          {/* Feature Bullets */}
          <div className="space-y-3.5 my-4">
            <div className="flex items-start gap-3 bg-slate-950/60 border border-slate-800 p-3 rounded-xl">
              <Activity className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white">Real-Time Sensor Telemetry</h4>
                <p className="text-[11px] text-slate-400">Monitor torque, rotational speed, air/process temperature & tool wear.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-slate-950/60 border border-slate-800 p-3 rounded-xl">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white">ML Risk & RUL Engine</h4>
                <p className="text-[11px] text-slate-400">Predict remaining useful life and failure probabilities before breakdown.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-slate-950/60 border border-slate-800 p-3 rounded-xl">
              <Sparkles className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white">GenAI Diagnostics & Chat Copilot</h4>
                <p className="text-[11px] text-slate-400">Ask the AI assistant directly about failure causes and repair schedules.</p>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 flex items-center gap-2 pt-2 border-t border-slate-800">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Industrial ISO 27001 Encrypted Session Portal</span>
          </div>
        </div>

        {/* Right Side: Login Form & Quick Access */}
        <div className="bg-slate-950/90 border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between shadow-inner">
          <div>
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white">Engineer Sign In</h3>
              <p className="text-xs text-slate-400">Enter your credentials or launch instant demo access</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Select Engineering Role</label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as User["role"])}
                  className="w-full bg-slate-900 border border-slate-700 text-xs text-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-cyan-500"
                >
                  <option value="Maintenance Engineer">Maintenance Engineer</option>
                  <option value="Plant Lead">Plant Operations Lead</option>
                  <option value="Reliability Specialist">Reliability Specialist</option>
                </select>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Work Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineer@plant-facilities.com"
                    className="w-full bg-slate-900 border border-slate-700 text-xs text-white pl-9 pr-3 py-2.5 rounded-xl placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-slate-900 border border-slate-700 text-xs text-white pl-9 pr-3 py-2.5 rounded-xl placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-cyan-500/20 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Authenticating...</span>
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Quick Demo Login Preset Buttons */}
          <div className="mt-6 pt-4 border-t border-slate-800/80">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
              ⚡ Instant One-Click Demo Access
            </p>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo("Maintenance Engineer", "harsh.pandey@plant4-industrial.com")}
                className="w-full bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between text-slate-200 transition group"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <div>
                    <div className="font-semibold">Harsh Pandey</div>
                    <div className="text-[10px] text-slate-400">Lead Maintenance Engineer</div>
                  </div>
                </div>
                <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded-md group-hover:bg-cyan-500/20">
                  Launch
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo("Plant Lead", "sarah.lead@industrial-ai.com")}
                className="w-full bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between text-slate-200 transition group"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                  <div>
                    <div className="font-semibold">Sarah Jenkins</div>
                    <div className="text-[10px] text-slate-400">Plant Operations Lead</div>
                  </div>
                </div>
                <span className="text-[10px] bg-purple-500/10 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded-md group-hover:bg-purple-500/20">
                  Launch
                </span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
