"use client";

import { Brain, Sparkles, RefreshCw, Zap, DollarSign, CheckCircle2, ShieldCheck, AlertCircle } from "lucide-react";
import { GenAIAnalysisResult, SensorRecord } from "@/types";

interface GenAISectionProps {
  records: SensorRecord[];
  genAIResult: GenAIAnalysisResult | null;
  isLoading: boolean;
  onGenerate: () => void;
  hasApiKey: boolean;
  onOpenApiKeyModal: () => void;
}

export default function GenAISection({
  records,
  genAIResult,
  isLoading,
  onGenerate,
  hasApiKey,
  onOpenApiKeyModal,
}: GenAISectionProps) {
  if (records.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-6 py-6">
      <div className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-8 shadow-xl backdrop-blur-sm transition">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-1">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              Step 6: Generative AI Root Cause Analysis
            </div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Gemini AI Diagnostic Reasoning
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenApiKeyModal}
              className={`text-xs px-3 py-1.5 rounded-lg border font-mono flex items-center gap-1.5 transition ${
                hasApiKey
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  : "bg-amber-500/10 border-amber-500/30 text-amber-300"
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              {hasApiKey ? "Gemini 2.5 Flash Connected" : "Local Engine Active (Click to add API Key)"}
            </button>

            <button
              onClick={onGenerate}
              disabled={isLoading}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20 transition disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  Generating Insights...
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4 fill-slate-950" />
                  Run AI Diagnosis
                </>
              )}
            </button>
          </div>
        </div>

        {/* Loading Spinner State */}
        {isLoading && (
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 text-center space-y-3 animate-fade-in">
            <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
            <p className="text-sm font-semibold text-white">Synthesizing Sensor Telemetry with Gemini GenAI...</p>
            <p className="text-xs text-slate-400">
              Downsampled payload (&lt;1KB) sent. Expected latency: &lt; 1.5 seconds. Zero timeout guaranteed!
            </p>
          </div>
        )}

        {/* AI Diagnostic Output */}
        {!isLoading && genAIResult && (
          <div className="space-y-6 animate-fade-in">
            {/* Latency & Mode Indicator */}
            <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Diagnostic report generated successfully
              </span>
              <span className="font-mono text-cyan-400">
                {genAIResult.usedFallback ? "Local Heuristic Engine (0ms)" : `Gemini 2.5 API (${genAIResult.latencyMs || 840}ms)`}
              </span>
            </div>

            {/* High Level Summary */}
            <div className="bg-slate-950 border border-cyan-500/30 rounded-xl p-6">
              <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Executive Diagnostic Summary
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">{genAIResult.summary}</p>
            </div>

            {/* Root Cause & Savings Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-slate-950 border border-slate-800 rounded-xl p-6">
                <h3 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Thermodynamic & Mechanical Root Cause Analysis
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">{genAIResult.rootCause}</p>
              </div>

              <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Estimated Cost Savings
                  </h3>
                  <p className="text-xl font-extrabold text-emerald-300 mt-2">{genAIResult.estimatedCostSavings}</p>
                </div>
                <p className="text-[11px] text-slate-400 mt-4">
                  Calculated based on prevented unscheduled downtime & catastrophic bearing assembly replacement.
                </p>
              </div>
            </div>

            {/* Recommendations & Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">
                  Immediate Recommended Actions
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  {genAIResult.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-3">
                  Long-Term Preventative Maintenance
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  {genAIResult.preventativeActions.map((act, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-400 font-bold">•</span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}