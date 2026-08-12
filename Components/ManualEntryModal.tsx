"use client";

import { useState } from "react";
import { Sliders, X, CheckCircle2, Play, Sparkles, AlertTriangle } from "lucide-react";
import { SensorRecord } from "@/types";

interface ManualEntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddRecord: (record: SensorRecord) => void;
}

export default function ManualEntryModal({ isOpen, onClose, onAddRecord }: ManualEntryModalProps) {
  const [machineId, setMachineId] = useState("M109");
  const [airTemp, setAirTemp] = useState("300.2");
  const [processTemp, setProcessTemp] = useState("311.5");
  const [rpm, setRpm] = useState("1550");
  const [torque, setTorque] = useState("55.4");
  const [toolWear, setToolWear] = useState("185");
  const [vibration, setVibration] = useState("2.4");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newRecord: SensorRecord = {
      id: String(Date.now()),
      machineId: machineId || "M109",
      airTemp: parseFloat(airTemp) || 300.0,
      processTemp: parseFloat(processTemp) || 310.0,
      rotationalSpeed: parseInt(rpm, 10) || 1500,
      torque: parseFloat(torque) || 45.0,
      toolWear: parseInt(toolWear, 10) || 120,
      vibration: parseFloat(vibration) || 1.8,
      failure: parseFloat(toolWear) > 180 || parseFloat(torque) > 60 || parseFloat(vibration) > 2.5 ? 1 : 0,
      timestamp: new Date().toLocaleTimeString(),
    };

    onAddRecord(newRecord);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-fade-in">
      <div className="bg-slate-900 border border-cyan-500/50 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/30 text-cyan-400">
            <Sliders className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Manual Telemetry Parameter Entry</h2>
            <p className="text-xs text-slate-400">Input custom sensor readings to test ML failure model & GenAI diagnosis</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Machine Identifier</label>
              <input
                type="text"
                value={machineId}
                onChange={(e) => setMachineId(e.target.value)}
                placeholder="M109"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Rotational Speed (RPM)</label>
              <input
                type="number"
                value={rpm}
                onChange={(e) => setRpm(e.target.value)}
                placeholder="1500"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Air Temp [K]</label>
              <input
                type="number"
                step="0.1"
                value={airTemp}
                onChange={(e) => setAirTemp(e.target.value)}
                placeholder="298.1"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Process Temp [K]</label>
              <input
                type="number"
                step="0.1"
                value={processTemp}
                onChange={(e) => setProcessTemp(e.target.value)}
                placeholder="308.6"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Torque [Nm]</label>
              <input
                type="number"
                step="0.1"
                value={torque}
                onChange={(e) => setTorque(e.target.value)}
                placeholder="40.0"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Tool Wear [min]</label>
              <input
                type="number"
                value={toolWear}
                onChange={(e) => setToolWear(e.target.value)}
                placeholder="120"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Vibration [mm/s]</label>
            <input
              type="number"
              step="0.1"
              value={vibration}
              onChange={(e) => setVibration(e.target.value)}
              placeholder="1.5"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
            />
          </div>

          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 py-2.5 rounded-xl font-semibold transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-cyan-500/20"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              Analyze Custom Telemetry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
