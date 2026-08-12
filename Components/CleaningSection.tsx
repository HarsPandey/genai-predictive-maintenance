"use client";

import { Sparkles, CheckCircle2, RefreshCw, ArrowRight } from "lucide-react";
import { useState } from "react";
import { SensorRecord } from "@/types";

interface CleaningSectionProps {
  records: SensorRecord[];
  isCleaned: boolean;
  onCleanData: () => void;
}

export default function CleaningSection({
  records,
  isCleaned,
  onCleanData,
}: CleaningSectionProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  if (records.length === 0) return null;

  const handleCleanClick = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onCleanData();
      setIsProcessing(false);
    }, 400);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-6">
      <div className="bg-slate-900/90 border border-slate-800 hover:border-purple-500/40 rounded-2xl p-8 shadow-xl backdrop-blur-sm transition">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-purple-400 text-xs font-mono uppercase tracking-widest mb-1">
              <span className="w-2 h-2 rounded-full bg-purple-400"></span>
              Step 3: Preprocessing & Feature Engineering
            </div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Automated Data Cleaning
            </h2>
          </div>

          <button
            onClick={handleCleanClick}
            disabled={isProcessing || isCleaned}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition shadow-lg ${
              isCleaned
                ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300"
                : "bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white shadow-purple-500/20"
            }`}
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Cleaning Datasets...
              </>
            ) : isCleaned ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Data Cleaned & Imputed
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Run Auto-Cleaning Pipeline
              </>
            )}
          </button>
        </div>

        {/* Cleaning Pipeline Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                1. Missing Value Imputation
              </h3>
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">Mean / Median</span>
            </div>
            <p className="text-xs text-slate-400">
              Imputes missing sensor temperature & RPM readings using statistical group medians.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                2. Outlier Normalization
              </h3>
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">Z-Score Clamp</span>
            </div>
            <p className="text-xs text-slate-400">
              Filters extreme telemetry spikes and caps sensor noise to improve machine learning accuracy.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                3. Feature Scaling
              </h3>
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">StandardScaler</span>
            </div>
            <p className="text-xs text-slate-400">
              Normalizes Torque (Nm) and Speed (RPM) for ML models and LLM prompt serialization.
            </p>
          </div>
        </div>

        {isCleaned && (
          <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-3 text-xs text-emerald-300 animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span>
              <strong>Preprocessing Complete:</strong> 0 missing values remain. Dataset is fully optimized for Recharts visualization and GenAI failure diagnosis!
            </span>
          </div>
        )}
      </div>
    </section>
  );
}