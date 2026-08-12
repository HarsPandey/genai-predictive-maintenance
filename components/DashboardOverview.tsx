"use client";

import { Activity, ShieldAlert, Zap, CheckCircle2, TrendingUp, Sparkles, ArrowRight, Database, FileText, AlertTriangle } from "lucide-react";
import { PredictionResult, GenAIAnalysisResult, SensorRecord } from "@/types";
import { SAMPLE_EQUIPMENT_LIST } from "./EquipmentSelector";
import LiveTelemetryStream from "./LiveTelemetryStream";
import PlantFloorMap from "./PlantFloorMap";
import AlarmAlertBanner from "./AlarmAlertBanner";

interface DashboardOverviewProps {
  records: SensorRecord[];
  prediction: PredictionResult | null;
  genAIResult: GenAIAnalysisResult | null;
  onLaunchPipeline: (step?: number) => void;
  onLoadSampleData: () => void;
}

export default function DashboardOverview({
  records,
  prediction,
  genAIResult,
  onLaunchPipeline,
  onLoadSampleData,
}: DashboardOverviewProps) {
  const highRiskCount = prediction?.highRiskCount ?? records.filter((r) => r.failure === 1 || r.toolWear > 180 || r.torque > 60).length;
  const avgHealth = prediction ? Math.round((1 - prediction.avgFailureProbability) * 100) : 78;
  const estimatedRUL = prediction?.estimatedRULHours ?? 142;

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-8">
      
      {/* Real-Time Alarm Protection Banner */}
      <AlarmAlertBanner />

      {/* Welcome Banner */}
      <div className="relative bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/60 border border-slate-800 rounded-3xl p-8 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              Plant Operations Command Center
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Mainten<span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">AIQ</span> Engine <br />
              <span className="text-2xl lg:text-3xl text-slate-300 font-semibold">
                Industrial Telemetry Analytics & GenAI Control
              </span>
            </h2>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
              Real-time failure detection across 3 industrial bays. Complete step-by-step telemetry validation, machine learning inference, and Gemini root-cause generation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onLaunchPipeline(1)}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold px-5 py-3 rounded-xl text-xs flex items-center gap-2 transition shadow-lg shadow-cyan-500/20"
            >
              <span>Launch 8-Step Guided Pipeline</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onLoadSampleData}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition"
            >
              <Database className="w-4 h-4 text-cyan-400" />
              Reload Telemetry Sample
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Fleet Health Score */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-400 mb-3 text-xs">
            <span className="font-semibold uppercase tracking-wider">Fleet Health Score</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white font-mono">{avgHealth}%</span>
            <span className="text-xs text-emerald-400 font-medium flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +2.4%
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Aggregated reliability across active equipment.</p>
        </div>

        {/* Card 2: High Risk Machinery */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-400 mb-3 text-xs">
            <span className="font-semibold uppercase tracking-wider">High Risk Units</span>
            <ShieldAlert className="w-4 h-4 text-rose-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-rose-400 font-mono">{highRiskCount}</span>
            <span className="text-xs text-slate-400">/ {records.length || 25} records</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Units exceeding thermal & wear thresholds.</p>
        </div>

        {/* Card 3: Est. Remaining Useful Life (RUL) */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-400 mb-3 text-xs">
            <span className="font-semibold uppercase tracking-wider">Est. Fleet RUL</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-amber-400 font-mono">{estimatedRUL}</span>
            <span className="text-xs text-slate-400">Hours</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Next scheduled preventative maintenance window.</p>
        </div>

        {/* Card 4: GenAI Status */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-400 mb-3 text-xs">
            <span className="font-semibold uppercase tracking-wider">GenAI Diagnostic Engine</span>
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-lg font-bold text-white">
              {genAIResult ? "Report Generated" : "Ready for Telemetry"}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            {genAIResult?.estimatedCostSavings ? `Est. Savings: ${genAIResult.estimatedCostSavings}` : "Gemini 2.5 Flash active"}
          </p>
        </div>
      </div>

      {/* Feature 1: Live Telemetry Stream Oscilloscope */}
      <LiveTelemetryStream />

      {/* Feature 2: Interactive Plant Floor Spatial Map */}
      <PlantFloorMap />

      {/* Equipment Fleet Status Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active Machinery Status Cards */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Active Plant Machinery Status</h3>
              <p className="text-xs text-slate-400">Live telemetry health and risk indicators</p>
            </div>
            <button
              onClick={() => onLaunchPipeline(5)}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
            >
              View ML Predictions <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {SAMPLE_EQUIPMENT_LIST.map((eq) => (
              <div
                key={eq.id}
                className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-700 transition"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-xl ${
                      eq.status === "Operational"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                        : eq.status === "Warning"
                        ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                        : "bg-rose-500/10 text-rose-400 border border-rose-500/30"
                    }`}
                  >
                    {eq.status === "Operational" && <CheckCircle2 className="w-5 h-5" />}
                    {eq.status === "Warning" && <AlertTriangle className="w-5 h-5" />}
                    {eq.status === "Critical Maintenance" && <ShieldAlert className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{eq.name}</h4>
                    <p className="text-[11px] text-slate-400">{eq.type} • {eq.location}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 text-xs">
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase">Health</div>
                    <div
                      className={`font-mono font-bold ${
                        eq.healthScore > 85
                          ? "text-emerald-400"
                          : eq.healthScore > 65
                          ? "text-amber-400"
                          : "text-rose-400"
                      }`}
                    >
                      {eq.healthScore}%
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] text-slate-500 uppercase">Last Serviced</div>
                    <div className="text-slate-300 font-mono">{eq.lastServiced}</div>
                  </div>

                  <button
                    onClick={() => onLaunchPipeline(1)}
                    className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-[11px] font-semibold px-3 py-1.5 rounded-lg transition"
                  >
                    Inspect
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Launch Workflow Steps */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Guided Workflow Steps</h3>
            <p className="text-xs text-slate-400 mb-4">Execute step-by-step diagnostic modules</p>

            <div className="space-y-2">
              {[
                { step: 1, name: "1. Telemetry Upload", icon: Database },
                { step: 2, name: "2. Quality Validation", icon: CheckCircle2 },
                { step: 3, name: "3. Data Preprocessing", icon: Zap },
                { step: 4, name: "4. Exploratory EDA", icon: TrendingUp },
                { step: 5, name: "5. ML Predictions", icon: Activity },
                { step: 6, name: "6. GenAI Diagnostic", icon: Sparkles },
                { step: 7, name: "7. AI Copilot Chat", icon: Sparkles },
                { step: 8, name: "8. Executive Report", icon: FileText },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.step}
                    onClick={() => onLaunchPipeline(item.step)}
                    className="w-full bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800/80 hover:border-cyan-500/40 p-2.5 rounded-xl text-xs text-left font-medium text-slate-300 hover:text-cyan-300 flex items-center justify-between transition group"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{item.name}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Pipeline Status: Active</span>
            <span className="text-cyan-400 font-mono">8 Steps Available</span>
          </div>
        </div>

      </div>
    </div>
  );
}
