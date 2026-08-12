"use client";

import { CheckCircle2, ChevronRight, ChevronLeft, Database, ShieldCheck, RefreshCw, BarChart2, Cpu, Sparkles, MessageSquare, FileText } from "lucide-react";

interface StepNavigationProps {
  currentStep: number;
  onSelectStep: (step: number) => void;
  completedSteps: number[];
}

export const PIPELINE_STEPS = [
  { id: 1, title: "1. Upload", icon: Database, desc: "Sensor Ingestion" },
  { id: 2, title: "2. Validation", icon: ShieldCheck, desc: "Health Audit" },
  { id: 3, title: "3. Cleaning", icon: RefreshCw, desc: "Preprocessing" },
  { id: 4, title: "4. EDA", icon: BarChart2, desc: "Analytics" },
  { id: 5, title: "5. ML Predict", icon: Cpu, desc: "RUL Model" },
  { id: 6, title: "6. GenAI", icon: Sparkles, desc: "Root Cause" },
  { id: 7, title: "7. AI Assistant", icon: MessageSquare, desc: "Copilot Chat" },
  { id: 8, title: "8. Report", icon: FileText, desc: "Executive PDF" },
];

export default function StepNavigation({
  currentStep,
  onSelectStep,
  completedSteps,
}: StepNavigationProps) {
  const handlePrev = () => {
    if (currentStep > 1) onSelectStep(currentStep - 1);
  };

  const handleNext = () => {
    if (currentStep < PIPELINE_STEPS.length) onSelectStep(currentStep + 1);
  };

  return (
    <div className="sticky top-[73px] z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 px-6 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Step Indicator Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto py-1 scrollbar-none">
          {PIPELINE_STEPS.map((step) => {
            const isActive = currentStep === step.id;
            const isDone = completedSteps.includes(step.id);
            const Icon = step.icon;

            return (
              <button
                key={step.id}
                onClick={() => onSelectStep(step.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition flex-shrink-0 border ${
                  isActive
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/20"
                    : isDone
                    ? "bg-slate-900 border-emerald-500/40 text-emerald-300 hover:bg-slate-850"
                    : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {isDone && !isActive ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
                )}
                <span>{step.title}</span>
              </button>
            );
          })}
        </div>

        {/* Prev / Next Controls */}
        <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
          <button
            onClick={handlePrev}
            disabled={currentStep === 1}
            className="bg-slate-900 hover:bg-slate-800 disabled:opacity-30 border border-slate-700 text-slate-200 text-xs px-3 py-1.5 rounded-xl flex items-center gap-1 transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          <span className="text-[11px] text-slate-400 font-mono">
            {currentStep} / {PIPELINE_STEPS.length}
          </span>

          <button
            onClick={handleNext}
            disabled={currentStep === PIPELINE_STEPS.length}
            className="bg-cyan-500/20 hover:bg-cyan-500/30 disabled:opacity-30 border border-cyan-500/40 text-cyan-300 text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1 transition"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
