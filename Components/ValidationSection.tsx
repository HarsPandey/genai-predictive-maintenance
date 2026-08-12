"use client";

import { ShieldCheck, AlertCircle, CheckCircle, Database, Search } from "lucide-react";
import { SensorRecord, ValidationSummary } from "@/types";
import { useState } from "react";

interface ValidationSectionProps {
  validation: ValidationSummary | null;
  records: SensorRecord[];
}

export default function ValidationSection({ validation, records }: ValidationSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  if (!validation || records.length === 0) return null;

  const filteredRecords = records.filter(
    (r) =>
      r.machineId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.failureType && r.failureType.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const totalPages = Math.ceil(filteredRecords.length / pageSize) || 1;
  const paginatedRecords = filteredRecords.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <section className="max-w-6xl mx-auto px-6 py-6">
      <div className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-8 shadow-xl backdrop-blur-sm transition">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-widest mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Step 2: Data Quality & Integrity Check
            </div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Automated Data Validation
            </h2>
          </div>

          {/* Quality Score Indicator */}
          <div className="flex items-center gap-3 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Data Quality Index</p>
              <p className="text-lg font-extrabold text-emerald-400">{validation.qualityScore}%</p>
            </div>
          </div>
        </div>

        {/* Validation Metric Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <p className="text-xs text-slate-400">Total Telemetry Rows</p>
            <p className="text-2xl font-bold text-white mt-1">{validation.totalRows}</p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <p className="text-xs text-slate-400">Missing Values</p>
            <p className={`text-2xl font-bold mt-1 ${validation.missingValues > 0 ? "text-amber-400" : "text-emerald-400"}`}>
              {validation.missingValues}
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <p className="text-xs text-slate-400">Duplicate Records</p>
            <p className="text-2xl font-bold text-emerald-400 mt-1">{validation.duplicates}</p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <p className="text-xs text-slate-400">Sensor Anomalies</p>
            <p className={`text-2xl font-bold mt-1 ${validation.anomaliesCount > 0 ? "text-amber-400" : "text-emerald-400"}`}>
              {validation.anomaliesCount}
            </p>
          </div>
        </div>

        {/* Dataset Preview & Search */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              Raw Sensor Telemetry Preview
            </h3>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search Machine ID..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 font-mono uppercase">
                <tr>
                  <th className="p-3">Machine ID</th>
                  <th className="p-3">Air Temp (K)</th>
                  <th className="p-3">Process Temp (K)</th>
                  <th className="p-3">Speed (RPM)</th>
                  <th className="p-3">Torque (Nm)</th>
                  <th className="p-3">Tool Wear (min)</th>
                  <th className="p-3">Vibration (mm/s)</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {paginatedRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-900/50 transition">
                    <td className="p-3 font-semibold text-cyan-400">{r.machineId}</td>
                    <td className="p-3">{r.airTemp}</td>
                    <td className="p-3">{r.processTemp}</td>
                    <td className="p-3">{r.rotationalSpeed}</td>
                    <td className="p-3">{r.torque}</td>
                    <td className="p-3">{r.toolWear}</td>
                    <td className="p-3">{r.vibration || 1.5}</td>
                    <td className="p-3">
                      {r.failure === 1 ? (
                        <span className="bg-rose-500/10 border border-rose-500/30 text-rose-400 px-2 py-0.5 rounded-md font-mono text-[10px]">
                          FAILURE ({r.failureType || "Critical"})
                        </span>
                      ) : (
                        <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2 py-0.5 rounded-md font-mono text-[10px]">
                          NORMAL
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Showing page {currentPage} of {totalPages}</span>
            <div className="flex gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
                className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-md disabled:opacity-40 hover:bg-slate-800 transition"
              >
                Previous
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
                className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-md disabled:opacity-40 hover:bg-slate-800 transition"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}