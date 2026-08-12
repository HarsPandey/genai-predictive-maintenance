"use client";

import Image from "next/image";

interface MaintenAIQLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function MaintenAIQLogo({ size = "md", className = "" }: MaintenAIQLogoProps) {
  const dimensions =
    size === "sm"
      ? "w-8 h-8"
      : size === "md"
      ? "w-10 h-10"
      : size === "lg"
      ? "w-16 h-16"
      : "w-24 h-24";

  return (
    <div className={`relative inline-flex items-center justify-center group cursor-pointer ${className}`}>
      {/* Outer Glowing Neon Aura */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-600 blur-md opacity-60 group-hover:opacity-100 transition duration-300 animate-pulse"></div>

      {/* Main Logo Image Container */}
      <div
        className={`relative ${dimensions} rounded-2xl overflow-hidden bg-slate-950 border border-cyan-400/60 shadow-xl shadow-cyan-500/20 backdrop-blur-xl flex items-center justify-center group-hover:scale-105 transition duration-300`}
      >
        <img
          src="/logo.png"
          alt="MaintenAIQ Logo"
          className="w-full h-full object-contain p-1"
        />
      </div>
    </div>
  );
}
