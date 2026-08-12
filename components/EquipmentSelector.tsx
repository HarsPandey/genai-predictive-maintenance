"use client";

import { Equipment } from "@/types";
import { Cpu, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

interface EquipmentSelectorProps {
  selectedId: string;
  onSelectEquipment: (eq: Equipment) => void;
}

export const SAMPLE_EQUIPMENT_LIST: Equipment[] = [
  {
    id: "eq_t800",
    name: "Gas Turbine Unit T-800",
    type: "Thermodynamic Turbine",
    location: "Bay 01 - Power Generation",
    status: "Warning",
    healthScore: 72,
    lastServiced: "2026-07-28",
  },
  {
    id: "eq_h404",
    name: "Hydraulic Pump H-404",
    type: "High-Pressure Fluid Pump",
    location: "Bay 03 - Fluid Lines",
    status: "Operational",
    healthScore: 94,
    lastServiced: "2026-08-02",
  },
  {
    id: "eq_c200",
    name: "Air Compressor C-200",
    type: "Pneumatic Compressor",
    location: "Bay 02 - Pneumatics",
    status: "Critical Maintenance",
    healthScore: 48,
    lastServiced: "2026-06-15",
  },
];

export default function EquipmentSelector({ selectedId, onSelectEquipment }: EquipmentSelectorProps) {
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-md backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-3">
        <Cpu className="w-4 h-4 text-cyan-400" />
        <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Active Equipment Unit
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {SAMPLE_EQUIPMENT_LIST.map((eq) => {
          const isSelected = eq.id === selectedId;
          return (
            <button
              key={eq.id}
              onClick={() => onSelectEquipment(eq)}
              className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                isSelected
                  ? "bg-cyan-500/10 border-cyan-500/60 shadow-md shadow-cyan-500/10"
                  : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-xs font-bold text-white truncate">{eq.name}</span>
                  {eq.status === "Operational" && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  {eq.status === "Warning" && <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                  {eq.status === "Critical Maintenance" && <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />}
                </div>
                <div className="text-[10px] text-slate-400">{eq.location}</div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-2 text-[10px]">
                <span className="text-slate-400">Health:</span>
                <span
                  className={`font-mono font-bold ${
                    eq.healthScore > 85
                      ? "text-emerald-400"
                      : eq.healthScore > 65
                      ? "text-amber-400"
                      : "text-rose-400"
                  }`}
                >
                  {eq.healthScore}%
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
