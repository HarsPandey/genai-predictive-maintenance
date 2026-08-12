"use client";

import { useState } from "react";
import { Cpu, MapPin, CheckCircle2, AlertTriangle, ShieldAlert, Activity, Info, X } from "lucide-react";
import { Equipment } from "@/types";
import { SAMPLE_EQUIPMENT_LIST } from "./EquipmentSelector";

export default function PlantFloorMap() {
  const [selectedMachine, setSelectedMachine] = useState<Equipment | null>(null);

  return (
    <div className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 shadow-xl backdrop-blur-sm transition">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/30">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              Facility Spatial Heatmap & Bay Layout
            </h3>
            <p className="text-xs text-slate-400">Interactive 2D spatial monitoring across 3 industrial plant bays</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Bay 01: Normal
          </span>
          <span className="flex items-center gap-1.5 text-amber-400">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> Bay 02: Warning
          </span>
          <span className="flex items-center gap-1.5 text-rose-400">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span> Bay 03: Critical
          </span>
        </div>
      </div>

      {/* Spatial Grid Floorplan */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/80 border border-slate-800 rounded-xl p-4 min-h-[220px]">
        
        {/* Bay 01 */}
        <div className="bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 p-4 rounded-xl relative group transition">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-3 flex items-center justify-between">
            <span>Bay 01 — Power Generation</span>
            <span className="text-emerald-400 font-bold">Zone Clean</span>
          </div>

          <div className="bg-slate-950 border border-emerald-500/30 p-3 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Gas Turbine T-800</h4>
                <p className="text-[10px] text-slate-400">Air Temp: 298.1 K</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedMachine(SAMPLE_EQUIPMENT_LIST[0])}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-[10px] px-2.5 py-1 rounded-lg transition"
            >
              Inspect
            </button>
          </div>
        </div>

        {/* Bay 02 */}
        <div className="bg-slate-900/60 border border-slate-800 hover:border-rose-500/40 p-4 rounded-xl relative group transition">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-3 flex items-center justify-between">
            <span>Bay 02 — Pneumatics</span>
            <span className="text-rose-400 font-bold">Critical Risk</span>
          </div>

          <div className="bg-slate-950 border border-rose-500/40 p-3 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-rose-500/10 text-rose-400 rounded-lg">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Air Compressor C-200</h4>
                <p className="text-[10px] text-rose-300">Vibration High (2.8 mm/s)</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedMachine(SAMPLE_EQUIPMENT_LIST[2])}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-[10px] px-2.5 py-1 rounded-lg transition"
            >
              Inspect
            </button>
          </div>
        </div>

        {/* Bay 03 */}
        <div className="bg-slate-900/60 border border-slate-800 hover:border-amber-500/40 p-4 rounded-xl relative group transition">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-3 flex items-center justify-between">
            <span>Bay 03 — Fluid Lines</span>
            <span className="text-amber-400 font-bold">Warning</span>
          </div>

          <div className="bg-slate-950 border border-amber-500/30 p-3 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Hydraulic Pump H-404</h4>
                <p className="text-[10px] text-slate-400">Torque: 62 Nm</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedMachine(SAMPLE_EQUIPMENT_LIST[1])}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-[10px] px-2.5 py-1 rounded-lg transition"
            >
              Inspect
            </button>
          </div>
        </div>

      </div>

      {/* Machine Inspection Modal */}
      {selectedMachine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fade-in">
          <div className="bg-slate-900 border border-cyan-500/50 rounded-2xl max-w-md w-full p-6 shadow-2xl relative text-xs">
            <button
              onClick={() => setSelectedMachine(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-base font-bold text-white mb-1">{selectedMachine.name}</h3>
            <p className="text-slate-400 mb-4">{selectedMachine.type} • {selectedMachine.location}</p>

            <div className="space-y-2.5 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Health Score:</span>
                <span className="font-mono font-bold text-cyan-400">{selectedMachine.healthScore}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status:</span>
                <span className="font-semibold text-white">{selectedMachine.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Last Serviced:</span>
                <span className="font-mono text-slate-300">{selectedMachine.lastServiced}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedMachine(null)}
              className="w-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 font-semibold py-2 rounded-xl mt-4 transition"
            >
              Close Inspection
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
