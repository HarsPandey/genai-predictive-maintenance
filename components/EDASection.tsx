"use client";

import { useState } from "react";
import { BarChart3, LineChart as LineChartIcon, PieChart as ScatterIcon, Activity } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
} from "recharts";
import { SensorRecord } from "@/types";

interface EDASectionProps {
  records: SensorRecord[];
}

export default function EDASection({ records }: EDASectionProps) {
  const [activeTab, setActiveTab] = useState<"wear" | "torque" | "vibration">("wear");

  if (records.length === 0) return null;

  // Chart 1: Tool wear by machine
  const toolWearData = records.map((r) => ({
    name: r.machineId,
    toolWear: r.toolWear,
    torque: r.torque,
    vibration: r.vibration || 1.5,
    failure: r.failure,
  }));

  // Chart 2: Torque vs Temperature scatter
  const scatterData = records.map((r) => ({
    x: r.torque,
    y: r.processTemp,
    z: r.toolWear,
    failure: r.failure,
    machineId: r.machineId,
  }));

  return (
    <section className="max-w-6xl mx-auto px-6 py-6">
      <div className="bg-slate-900/90 border border-slate-800 hover:border-sky-500/40 rounded-2xl p-8 shadow-xl backdrop-blur-sm transition">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-sky-400 text-xs font-mono uppercase tracking-widest mb-1">
              <span className="w-2 h-2 rounded-full bg-sky-400"></span>
              Step 4: Exploratory Data Analysis (EDA)
            </div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Sensor Telemetry Insights
            </h2>
          </div>

          {/* EDA View Tabs */}
          <div className="flex bg-slate-950 p-1 border border-slate-800 rounded-xl">
            <button
              onClick={() => setActiveTab("wear")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                activeTab === "wear"
                  ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              Tool Wear
            </button>

            <button
              onClick={() => setActiveTab("torque")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                activeTab === "torque"
                  ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              Torque vs Temp
            </button>

            <button
              onClick={() => setActiveTab("vibration")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                activeTab === "vibration"
                  ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <LineChartIcon className="w-3.5 h-3.5" />
              Vibration Levels
            </button>
          </div>
        </div>

        {/* Chart Render Container */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6 h-[340px] relative">
          {activeTab === "wear" && (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={toolWearData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} label={{ value: "Minutes", angle: -90, position: "insideLeft", fill: "#94a3b8", fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "0.75rem", color: "#fff", fontSize: "12px" }}
                />
                <Bar dataKey="toolWear" radius={[6, 6, 0, 0]}>
                  {toolWearData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.failure === 1 ? "#f43f5e" : "#06b6d4"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}

          {activeTab === "torque" && (
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis type="number" dataKey="x" name="Torque" unit="Nm" stroke="#94a3b8" fontSize={11} />
                <YAxis type="number" dataKey="y" name="Process Temp" unit="K" stroke="#94a3b8" fontSize={11} domain={["auto", "auto"]} />
                <ZAxis type="number" dataKey="z" range={[50, 300]} name="Tool Wear" />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "0.75rem", color: "#fff", fontSize: "12px" }}
                />
                <Scatter name="Machines" data={scatterData}>
                  {scatterData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.failure === 1 ? "#f43f5e" : "#38bdf8"} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          )}

          {activeTab === "vibration" && (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={toolWearData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} label={{ value: "mm/s", angle: -90, position: "insideLeft", fill: "#94a3b8", fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "0.75rem", color: "#fff", fontSize: "12px" }}
                />
                <Bar dataKey="vibration" fill="#a855f7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="flex items-center gap-4 mt-4 text-xs text-slate-400 justify-end">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-cyan-500"></span>
            <span>Normal Operation</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500"></span>
            <span>Failure Triggered</span>
          </div>
        </div>
      </div>
    </section>
  );
}