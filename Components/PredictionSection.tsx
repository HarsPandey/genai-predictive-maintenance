"use client";

import { AlertTriangle, CheckCircle, Clock, Cpu, BarChart2, ShieldAlert } from "lucide-react";
import { PredictionResult } from "@/types";

interface PredictionSectionProps {
  prediction: PredictionResult | null;
}

export default function PredictionSection({ prediction }: PredictionSectionProps) {
  if (!prediction || prediction.machinePredictions.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-6 py-6">
      <div className="bg-slate-900/90 border border-slate-800 hover:border-rose-500/40 rounded-2xl p-8 shadow-xl backdrop-blur-sm transition">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-rose-400 text-xs font-mono uppercase tracking-widest mb-1">
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse"></span>
              Step 5: Machine Learning Inference Engine
            </div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Machine Failure & RUL Predictions
            </h2>
          </div>

          {/* Overall Health Status Badge */}
          <div
            className={`flex items-center gap-3 border rounded-xl px-4 py-2.5 ${
              prediction.overallHealth === "Critical"
                ? "bg-rose-500/10 border-rose-500/40 text-rose-300"
                : prediction.overallHealth === "Warning"
                ? "bg-amber-500/10 border-amber-500/40 text-amber-300"
                : "bg-emerald-500/10 border-emerald-500/40 text-emerald-300"
            }`}
          >
            {prediction.overallHealth === "Critical" ? (
              <AlertTriangle className="w-5 h-5 text-rose-400 animate-bounce" />
            ) : (
              <CheckCircle className="w-5 h-5 text-emerald-400" />
            )}
            <div>
              <p className="text-[10px] uppercase tracking-wider font-semibold opacity-80">Fleet Health Status</p>
              <p className="text-lg font-extrabold">{prediction.overallHealth.toUpperCase()}</p>
            </div>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6 text-center">
            <h3 className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Avg Failure Risk</h3>
            <p className={`text-4xl font-extrabold mt-2 ${prediction.avgFailureProbability > 50 ? "text-rose-400" : "text-amber-400"}`}>
              {prediction.avgFailureProbability}%
            </p>
            <p className="text-[11px] text-slate-500 mt-1">Cross-fleet aggregate probability</p>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6 text-center">
            <h3 className="text-xs text-slate-400 font-semibold uppercase tracking-wider">High Risk Machinery</h3>
            <p className="text-4xl font-extrabold text-rose-400 mt-2">
              {prediction.highRiskCount} <span className="text-sm font-normal text-slate-400">units</span>
            </p>
            <p className="text-[11px] text-slate-500 mt-1">Require immediate maintenance</p>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6 text-center">
            <h3 className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Min Remaining Useful Life</h3>
            <p className="text-4xl font-extrabold text-amber-400 mt-2 flex items-center justify-center gap-1">
              <Clock className="w-6 h-6 text-amber-400" />
              {prediction.estimatedRULHours} <span className="text-sm font-normal text-slate-400">hrs</span>
            </p>
            <p className="text-[11px] text-slate-500 mt-1">Estimated window before breakdown</p>
          </div>
        </div>

        {/* Individual Machine Predictions Grid */}
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          Unit-Level Risk Matrix
        </h3>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {prediction.machinePredictions.slice(0, 6).map((m) => (
            <div
              key={m.machineId}
              className={`p-4 rounded-xl border transition ${
                m.health === "Critical"
                  ? "bg-rose-950/30 border-rose-500/40"
                  : m.health === "Warning"
                  ? "bg-amber-950/30 border-amber-500/40"
                  : "bg-slate-950/60 border-slate-800"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-white text-sm">{m.machineId}</span>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                    m.health === "Critical"
                      ? "bg-rose-500/20 text-rose-300"
                      : m.health === "Warning"
                      ? "bg-amber-500/20 text-amber-300"
                      : "bg-emerald-500/20 text-emerald-300"
                  }`}
                >
                  {m.health} ({m.probability}%)
                </span>
              </div>

              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-3">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    m.health === "Critical" ? "bg-rose-500" : m.health === "Warning" ? "bg-amber-500" : "bg-emerald-500"
                  }`}
                  style={{ width: `${m.probability}%` }}
                ></div>
              </div>

              <p className="text-[11px] text-slate-400 line-clamp-1">
                <strong>Primary Driver:</strong> {m.topRiskFactor}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                <strong>RUL:</strong> ~{m.rulHours} operational hours
              </p>
            </div>
          ))}
        </div>

        {/* Feature Importance */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-purple-400" />
            ML Feature Importance Analysis
          </h3>
          <div className="space-y-2.5">
            {prediction.featureImportances.map((fi) => (
              <div key={fi.feature} className="space-y-1">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>{fi.feature}</span>
                  <span className="font-mono text-purple-400">{fi.importance}%</span>
                </div>
                <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-purple-500 h-full rounded-full"
                    style={{ width: `${fi.importance}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}