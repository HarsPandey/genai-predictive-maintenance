"use client";

import { useState, useEffect } from "react";
import { Activity, Play, Pause, AlertTriangle, RefreshCw, Zap, ShieldAlert } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

interface TelemetryPoint {
  time: string;
  rpm: number;
  torque: number;
  vibration: number;
  temp: number;
}

export default function LiveTelemetryStream() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [data, setData] = useState<TelemetryPoint[]>([]);
  const [latestAlert, setLatestAlert] = useState<string | null>(null);

  // Generate initial 15 points
  useEffect(() => {
    const initial: TelemetryPoint[] = [];
    const now = Date.now();
    for (let i = 15; i >= 0; i--) {
      const timeStr = new Date(now - i * 1000).toLocaleTimeString([], {
        hour12: false,
        minute: "2-digit",
        second: "2-digit",
      });
      initial.push({
        time: timeStr,
        rpm: 1450 + Math.floor(Math.random() * 120),
        torque: 38 + Math.floor(Math.random() * 25),
        vibration: parseFloat((1.2 + Math.random() * 1.5).toFixed(2)),
        temp: parseFloat((305 + Math.random() * 10).toFixed(1)),
      });
    }
    setData(initial);
  }, []);

  // Ticking 1-second live stream interval
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const timeStr = new Date().toLocaleTimeString([], {
        hour12: false,
        minute: "2-digit",
        second: "2-digit",
      });

      const nextPoint: TelemetryPoint = {
        time: timeStr,
        rpm: 1450 + Math.floor(Math.random() * 150),
        torque: Math.random() > 0.8 ? 68 + Math.floor(Math.random() * 10) : 38 + Math.floor(Math.random() * 25),
        vibration: parseFloat((1.2 + Math.random() * (Math.random() > 0.85 ? 2.5 : 1.2)).toFixed(2)),
        temp: parseFloat((305 + Math.random() * 12).toFixed(1)),
      };

      if (nextPoint.torque > 65) {
        setLatestAlert(`⚠️ High Torque Spike detected (${nextPoint.torque} Nm) at ${timeStr}`);
      } else if (nextPoint.vibration > 2.5) {
        setLatestAlert(`🚨 Vibration Anomaly (${nextPoint.vibration} mm/s) detected at ${timeStr}`);
      }

      setData((prev) => [...prev.slice(1), nextPoint]);
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 shadow-xl backdrop-blur-sm transition">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/30">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white">Live Telemetry Oscilloscope</h3>
              <span className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-mono px-2 py-0.5 rounded-full uppercase">
                1-Sec Realtime Stream
              </span>
            </div>
            <p className="text-xs text-slate-400">Continuous rotational speed, torque & vibration monitoring</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition border ${
              isPlaying
                ? "bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20"
                : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20"
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause Stream</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Resume Stream</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Alert Ticker Banner */}
      {latestAlert && (
        <div className="bg-rose-950/40 border border-rose-500/40 rounded-xl p-3 mb-4 text-xs text-rose-300 flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
            <span className="font-mono">{latestAlert}</span>
          </div>
          <button onClick={() => setLatestAlert(null)} className="text-slate-400 hover:text-white text-[10px]">
            Dismiss
          </button>
        </div>
      )}

      {/* Recharts Oscilloscope Stream */}
      <div className="h-64 w-full bg-slate-950/80 border border-slate-800 rounded-xl p-3">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
            <YAxis stroke="#64748b" tick={{ fontSize: 10 }} />
            <Tooltip
              contentStyle={{ backgroundColor: "#020617", borderColor: "#334155", borderRadius: "12px", fontSize: "11px" }}
            />
            <Line type="monotone" dataKey="torque" name="Torque (Nm)" stroke="#38bdf8" strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line type="monotone" dataKey="vibration" name="Vibration (mm/s)" stroke="#f43f5e" strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-500 mt-3 pt-2 border-t border-slate-800">
        <span className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${isPlaying ? "bg-emerald-400 animate-ping" : "bg-slate-600"}`}></span>
          Status: {isPlaying ? "Live Oscilloscope Ticking" : "Paused"}
        </span>
        <span className="font-mono">Sensor Sample Rate: 1,000ms</span>
      </div>
    </div>
  );
}
