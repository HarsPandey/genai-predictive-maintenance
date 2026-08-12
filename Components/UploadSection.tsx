import { useState, useRef } from "react";
import { Upload, FileSpreadsheet, CheckCircle2, Play, Sparkles, AlertCircle, Sliders } from "lucide-react";
import Papa from "papaparse";
import { SensorRecord } from "@/types";
import ManualEntryModal from "./ManualEntryModal";

interface UploadSectionProps {
  records: SensorRecord[];
  onDataLoaded: (records: SensorRecord[], filename: string) => void;
  onLoadSample: () => void;
  onRunPipeline: () => void;
}

export default function UploadSection({
  records,
  onDataLoaded,
  onLoadSample,
  onRunPipeline,
}: UploadSectionProps) {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string>("");
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    setFileName(file.name);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: (results) => {
        const parsedRecords: SensorRecord[] = (results.data as any[]).map((row, i) => ({
          id: String(i + 1),
          machineId: row.Machine_ID || row.machineId || row["UDI"] || row["Product ID"] || `M${101 + (i % 10)}`,
          airTemp: Number(row["Air temperature [K]"] || row.airTemp || row.AirTemp || 298.1),
          processTemp: Number(row["Process temperature [K]"] || row.processTemp || row.ProcessTemp || 308.6),
          rotationalSpeed: Number(row["Rotational speed [rpm]"] || row.rotationalSpeed || row.RPM || 1500),
          torque: Number(row["Torque [Nm]"] || row.torque || row.Torque || 40.0),
          toolWear: Number(row["Tool wear [min]"] || row.toolWear || row.ToolWear || 0),
          vibration: Number(row.vibration || row.Vibration || 1.5),
          failure: Number(row["Target"] || row.failure || row.Machine_failure || 0),
          failureType: row["Failure Type"] || row.failureType || undefined,
        }));

        onDataLoaded(parsedRecords, file.name);
      },
    });
  };

  const handleManualAddRecord = (record: SensorRecord) => {
    onDataLoaded([record, ...records], "Manual Entry Test");
    setFileName("Manual Parameter Entry");
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => setDragActive(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-6">
      <div className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-8 shadow-xl backdrop-blur-sm transition-all duration-300">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-1">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              Step 1: Data Ingestion
            </div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Upload Sensor Telemetry CSV or Enter Parameters
            </h2>
          </div>
          
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsManualModalOpen(true)}
              className="bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 transition"
            >
              <Sliders className="w-4 h-4 text-cyan-400" />
              Manual Parameter Entry
            </button>

            <button
              onClick={onLoadSample}
              className="bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-300 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Quick Demo Dataset
            </button>
          </div>
        </div>

        {/* Drag and Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${
            dragActive
              ? "border-cyan-400 bg-cyan-500/10 scale-[1.01]"
              : "border-slate-700 bg-slate-950/50 hover:border-slate-500"
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            accept=".csv"
            onChange={(e) => {
              if (e.target.files?.length) {
                processFile(e.target.files[0]);
              }
            }}
            className="hidden"
          />

          <div className="mx-auto w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 mb-3 shadow-inner">
            <Upload className="w-6 h-6" />
          </div>

          <p className="text-sm font-semibold text-slate-200">
            Click to upload or drag & drop machine CSV data
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Supports standard Predictive Maintenance schema (Air Temp, Process Temp, RPM, Torque, Tool Wear)
          </p>
        </div>

        {/* Loaded Dataset Info Banner */}
        {records.length > 0 && (
          <div className="mt-6 bg-slate-950 border border-emerald-500/30 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  Dataset Ready: <span className="text-emerald-400">{fileName || "Telemetry Data"}</span>
                </h3>
                <div className="flex items-center gap-4 text-xs text-slate-400 mt-1">
                  <span><strong>{records.length}</strong> Records</span>
                  <span><strong>8</strong> Telemetry Sensors</span>
                  <span><strong>{records.filter(r => r.failure === 1).length}</strong> Active Failures</span>
                </div>
              </div>
            </div>

            <button
              onClick={onRunPipeline}
              className="w-full md:w-auto bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition transform hover:scale-[1.02]"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              Execute Predictive AI Pipeline
            </button>
          </div>
        )}

        {/* Manual Parameter Entry Modal */}
        <ManualEntryModal
          isOpen={isManualModalOpen}
          onClose={() => setIsManualModalOpen(false)}
          onAddRecord={handleManualAddRecord}
        />
      </div>
    </section>
  );
}