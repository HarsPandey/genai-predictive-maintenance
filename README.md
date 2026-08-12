# 🚀 MaintenAIQ — Industrial GenAI Telemetry & Machine Intelligence Platform

> **PREDICT. PREVENT. PERFORM.**  
> An enterprise-grade, end-to-end industrial predictive maintenance application built with Next.js 16, TypeScript, Tailwind CSS, Web Audio API, and Google Gemini AI.

---

![MaintenAIQ Architecture Banner](./public/logo.png)

## 🌟 Key Features

- **⚡ 100% Free Out of the Box**: Zero API key configuration required. Powered by instant local heuristic algorithms with optional Gemini 2.5 Flash integration.
- **📊 1-Second Live Oscilloscope Stream**: Real-time sensor telemetry stream with high-frequency torque & vibration anomaly detection.
- **🗺️ Interactive Plant Floor Spatial Heatmap**: 2D industrial layout monitoring Bay 01 (Power Gen), Bay 02 (Pneumatics), and Bay 03 (Fluid Lines) with live machine inspection modals.
- **🔔 Web Audio Synthesized Siren System**: Instant browser-native emergency alarm sounds synthesized via Web Audio API.
- **📄 Executive PDF Audit Exporter with QR Verification**: Print-ready reliability engineering report featuring live QR code verification.
- **🎛️ Manual Telemetry Parameter Entry Form**: Input custom sensor readings (Air Temp, Process Temp, RPM, Torque, Tool Wear, Vibration) to test ML models instantly.
- **💬 MaintenAIQ Copilot**: Omnipresent AI Assistant supporting Hinglish and English queries for root-cause diagnosis.
- **🎨 Multi-Theme System**: Instant switching between 🌙 Dark Industrial Mode, ☀️ Daylight Corporate Mode, and ⚡ Cyberpunk Neon Mode.

---

## 🛠️ Guided 8-Step Maintenance Pipeline

1. **📥 Data Ingestion**: Upload custom CSV telemetry or use 1-click Kaggle Predictive Maintenance dataset.
2. **🔍 Quality Validation**: Automated range & sanity check for sensor anomalies.
3. **⚙️ Data Preprocessing**: Telemetry cleaning, outlier capping, and feature normalization.
4. **📈 Exploratory Data Analysis (EDA)**: Interactive distribution charts and correlation heatmaps.
5. **🤖 Machine Learning Risk Engine**: RUL (Remaining Useful Life) hours calculation and failure classification.
6. **✨ Gemini GenAI Root-Cause Diagnostic**: Natural language failure diagnosis & cost-saving estimates.
7. **💬 MaintenAIQ AI Copilot**: Interactive Q&A for maintenance procedures.
8. **📄 Certified Audit Report**: Executive summary export with QR authenticity verification.

---

## 🚀 Quick Start & Local Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **yarn**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/genai-predictive-maintenance.git

# 2. Navigate to project directory
cd genai-predictive-maintenance

# 3. Install dependencies
npm install

# 4. Start local dev server
npm run dev
```

Open `http://localhost:3000` (or `http://maintenaiq.local:3000`) in your browser.

---

## 📦 Production Build & Deployment

```bash
# Compile optimized Next.js production build
npm run build

# Start production server
npm start
```

### Vercel / Netlify Deployment
This project is fully optimized for **Vercel** and **Netlify** one-click deployment:
1. Push your repository to **GitHub**.
2. Connect repository to Vercel or Netlify.
3. Set build command: `npm run build` and output directory: `.next`.
4. Deploy!

---

## 📜 Dataset Schema Reference

The platform natively accepts telemetry CSV files with the following headers:

| Column Name | Units | Description |
| :--- | :--- | :--- |
| `UDI` / `Product ID` | String | Unique Machine Identifier |
| `Air temperature [K]` | Kelvin | Ambient air temperature reading |
| `Process temperature [K]` | Kelvin | Internal machine operating temperature |
| `Rotational speed [rpm]` | RPM | Spindle rotational speed |
| `Torque [Nm]` | Nm | Operational torque force |
| `Tool wear [min]` | Minutes | Cumulative toolbit usage duration |
| `vibration` | mm/s | Structural vibration displacement |

---

## 🛡️ License

Distributed under the **MIT License**. Free for commercial, personal, and academic research use.
