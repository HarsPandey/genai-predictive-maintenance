"use client";

import { useState } from "react";
import { Volume2, VolumeX, ShieldAlert, AlertTriangle } from "lucide-react";

export default function AlarmAlertBanner() {
  const [isSoundMuted, setIsSoundMuted] = useState(false);

  const playIndustrialBeep = () => {
    if (isSoundMuted) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
      osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.3);

      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    } catch (e) {
      console.log("Audio synthesis blocked or unsupported");
    }
  };

  return (
    <div className="bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-rose-500/30 rounded-2xl p-4 flex items-center justify-between gap-4 text-xs backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/30">
          <ShieldAlert className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <div className="font-bold text-white flex items-center gap-2">
            <span>Critical Anomaly Protection & Alarm Signal Active</span>
            <span className="bg-rose-500/20 text-rose-300 text-[10px] font-mono px-2 py-0.5 rounded-full uppercase">
              Bay 02 Alert
            </span>
          </div>
          <p className="text-slate-400 text-[11px]">
            Air Compressor C-200 exceeding 2.5 mm/s vibration threshold. Instant Web Audio siren enabled.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={playIndustrialBeep}
          className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 transition"
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Test Alarm Siren</span>
        </button>

        <button
          onClick={() => setIsSoundMuted(!isSoundMuted)}
          className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 p-2 rounded-xl transition"
          title={isSoundMuted ? "Unmute Alarm" : "Mute Alarm"}
        >
          {isSoundMuted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
        </button>
      </div>
    </div>
  );
}
