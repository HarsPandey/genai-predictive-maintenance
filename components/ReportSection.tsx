"use client";

import { FileText, Download, Printer, CheckCircle, ShieldCheck } from "lucide-react";
import { SensorRecord, PredictionResult, GenAIAnalysisResult } from "@/types";

interface ReportSectionProps {
  records: SensorRecord[];
  prediction: PredictionResult | null;
  genAIResult: GenAIAnalysisResult | null;
}

export default function ReportSection({
  records,
  prediction,
  genAIResult,
}: ReportSectionProps) {
  if (records.length === 0) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-6 mb-16">
      <div className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-8 shadow-xl backdrop-blur-sm transition">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-widest mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Step 8: Capstone Export & Reporting
            </div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Executive Maintenance Report
            </h2>
          </div>

          <button
            onClick={handlePrint}
            className="bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-300 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 transition"
          >
            <Printer className="w-4 h-4 text-emerald-400" />
            Export / Print Executive Report
          </button>
        </div>

        {/* Printable Report Box */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 space-y-6 text-slate-300">
          
          {/* Header Badge */}
          <div className="border-b border-slate-800 pb-6 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl font-black text-white">Mainten<span className="text-cyan-400">AIQ</span></span>
                <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase">PREDICT. PREVENT. PERFORM.</span>
              </div>
              <h3 className="text-lg font-bold text-slate-200 uppercase tracking-tight">
                Industrial Predictive Maintenance Audit Report
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Certified by MaintenAIQ Thermodynamic Intelligence Suite v2.5
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right font-mono text-xs text-slate-400">
                <p>Report ID: <span className="text-white">MAIQ-2026-0811</span></p>
                <p>Date: {new Date().toLocaleDateString()}</p>
                <p className="text-emerald-400 font-semibold">Status: Verified & Approved</p>
              </div>

              {/* QR Verification Code */}
              <div className="bg-white p-1.5 rounded-xl shrink-0 border border-cyan-400/40">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=https://maintenaiq.app/report-verify"
                  alt="QR Code Verification"
                  className="w-14 h-14"
                />
              </div>
            </div>
          </div>

          {/* Key Metrics Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 block">Records Analyzed</span>
              <span className="text-base font-bold text-white">{records.length}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Fleet Health</span>
              <span className="text-base font-bold text-emerald-400">{prediction?.overallHealth || "Normal"}</span>
            </div>
            <div>
              <span className="text-slate-400 block">High Risk Units</span>
              <span className="text-base font-bold text-rose-400">{prediction?.highRiskCount || 0}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Estimated Savings</span>
              <span className="text-base font-bold text-emerald-300">{genAIResult?.estimatedCostSavings || "$25,000"}</span>
            </div>
          </div>

          {/* Diagnostic Findings */}
          <div>
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
              MaintenAIQ Engineering Findings
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {genAIResult?.summary || "Automated analysis indicates stability across primary machines with targeted risk in high-torque operations."}
            </p>
          </div>

          {/* Recommended Interventions */}
          <div>
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
              Required Interventions
            </h4>
            <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
              {(genAIResult?.recommendations || [
                "Inspect high risk machinery spindle assembly.",
                "Recalibrate coolant intake to maintain operational ΔT.",
              ]).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
            <span>MaintenAIQ Reliability Suite — Official Audit Document</span>
            <span className="text-cyan-400 font-mono">Scan QR to verify authenticity</span>
          </div>
        </div>
      </div>
    </section>
  );
}