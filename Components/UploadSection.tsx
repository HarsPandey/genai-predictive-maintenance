"use client";

import { useState } from "react";
import Papa from "papaparse";

export default function UploadSection() {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<any[]>([]);

  const handleFileUpload = (selectedFile: File) => {
    setFile(selectedFile);

    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,

      complete: (results) => {
        setData(results.data as any[]);
        console.log(results.data);
      },
    });
  };

  return (
    <section className="max-w-6xl mx-auto mt-10 px-6">
      <div className="bg-slate-900 border border-cyan-500 rounded-2xl p-8 shadow-xl">

        <h2 className="text-3xl font-bold text-cyan-400 mb-4">
          Upload CSV Sensor Data
        </h2>

        <p className="text-gray-400 mb-6">
          Upload your machine sensor dataset.
        </p>

        <input
          type="file"
          accept=".csv"
          onChange={(e) => {
            if (e.target.files?.length) {
              handleFileUpload(e.target.files[0]);
            }
          }}
          className="w-full bg-slate-800 p-3 rounded-lg"
        />

        {file && (
          <div className="mt-6 bg-slate-800 rounded-xl p-5">

            <h3 className="text-green-400 text-xl font-bold">
              File Uploaded Successfully
            </h3>

            <p className="mt-3">
              <strong>Name:</strong> {file.name}
            </p>

            <p>
              <strong>Rows:</strong> {data.length}
            </p>

            <button className="mt-6 bg-cyan-500 text-black px-6 py-3 rounded-lg font-semibold">
              Start Analysis
            </button>

          </div>
        )}

      </div>
    </section>
  );
}