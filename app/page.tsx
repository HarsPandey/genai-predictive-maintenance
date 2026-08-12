"use client";

import { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import IntroSplashScreen from "@/components/IntroSplashScreen";
import LandingPage from "@/components/LandingPage";
import LoginPage from "@/components/LoginPage";
import Header from "@/components/Header";
import ApiKeyModal from "@/components/ApiKeyModal";
import ManualEntryModal from "@/components/ManualEntryModal";
import DashboardOverview from "@/components/DashboardOverview";
import StepNavigation, { PIPELINE_STEPS } from "@/components/StepNavigation";
import EquipmentSelector, { SAMPLE_EQUIPMENT_LIST } from "@/components/EquipmentSelector";
import ToastNotification from "@/components/ToastNotification";

import UploadSection from "@/components/UploadSection";
import ValidationSection from "@/components/ValidationSection";
import CleaningSection from "@/components/CleaningSection";
import EDASection from "@/components/EDASection";
import PredictionSection from "@/components/PredictionSection";
import GenAISection from "@/components/GenAISection";
import ChatbotSection from "@/components/ChatbotSection";
import ReportSection from "@/components/ReportSection";
import FloatingChatWidget from "@/components/FloatingChatWidget";

import { SensorRecord, ValidationSummary, PredictionResult, GenAIAnalysisResult, ViewMode, Toast, Equipment } from "@/types";
import { SAMPLE_SENSOR_DATA } from "@/lib/sampleData";
import { validateDataset, cleanDataset, predictFailures } from "@/lib/mlEngine";
import { ChevronRight, ChevronLeft } from "lucide-react";

function MainAppContent() {
  const { isAuthenticated, login } = useAuth();

  // Intro splash screen control
  const [showSplash, setShowSplash] = useState(true);

  // App Navigation & View Modes
  const [viewMode, setViewMode] = useState<ViewMode>("landing");
  const [showLoginPage, setShowLoginPage] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([1, 2, 4, 5]);

  // Telemetry & Diagnostic state
  const [records, setRecords] = useState<SensorRecord[]>([]);
  const [validation, setValidation] = useState<ValidationSummary | null>(null);
  const [isCleaned, setIsCleaned] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [genAIResult, setGenAIResult] = useState<GenAIAnalysisResult | null>(null);
  const [isGenAILoading, setIsGenAILoading] = useState(false);

  // Active Machinery selection
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment>(SAMPLE_EQUIPMENT_LIST[0]);

  // API Key management & Manual Entry
  const [apiKey, setApiKey] = useState("");
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [isManualEntryModalOpen, setIsManualEntryModalOpen] = useState(false);

  // Toast Notifications
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, type: Toast["type"] = "info") => {
    const id = String(Date.now());
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load saved API key & auto-populate sample dataset on initial load
  useEffect(() => {
    const savedKey = localStorage.getItem("user_gemini_api_key");
    if (savedKey) setApiKey(savedKey);

    loadSampleData();
  }, []);

  const saveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem("user_gemini_api_key", key);
    addToast("Gemini API key updated successfully", "success");
  };

  const loadSampleData = () => {
    const data = SAMPLE_SENSOR_DATA;
    setRecords(data);
    const val = validateDataset(data);
    setValidation(val);
    setIsCleaned(false);

    const pred = predictFailures(data);
    setPrediction(pred);

    setCompletedSteps([1, 2, 4, 5]);
    runGenAIAnalysis(data, apiKey);
  };

  const resetData = () => {
    setRecords([]);
    setValidation(null);
    setIsCleaned(false);
    setPrediction(null);
    setGenAIResult(null);
    setCompletedSteps([]);
    addToast("Dataset & analysis reset", "info");
  };

  const handleDataLoaded = (parsedRecords: SensorRecord[], filename: string) => {
    setRecords(parsedRecords);
    const val = validateDataset(parsedRecords);
    setValidation(val);
    setIsCleaned(false);

    const pred = predictFailures(parsedRecords);
    setPrediction(pred);

    setCompletedSteps([1, 2, 4, 5]);
    addToast(`Ingested ${parsedRecords.length} telemetry records from ${filename}`, "success");

    runGenAIAnalysis(parsedRecords, apiKey);
  };

  const handleCleanData = () => {
    const cleaned = cleanDataset(records);
    setRecords(cleaned);
    const val = validateDataset(cleaned);
    setValidation(val);
    setIsCleaned(true);

    const pred = predictFailures(cleaned);
    setPrediction(pred);

    if (!completedSteps.includes(3)) {
      setCompletedSteps((prev) => [...prev, 3]);
    }
    addToast("Telemetry dataset cleaned & normalized", "success");
  };

  const handleSelectEquipment = (eq: Equipment) => {
    setSelectedEquipment(eq);
    loadSampleData();
    addToast(`Switched active monitoring to ${eq.name}`, "info");
  };

  const runGenAIAnalysis = async (targetRecords = records, keyToUse = apiKey) => {
    if (targetRecords.length === 0) return;
    setIsGenAILoading(true);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ records: targetRecords, apiKey: keyToUse }),
      });

      if (!response.ok) {
        throw new Error(`API HTTP ${response.status}`);
      }

      const data = await response.json();
      setGenAIResult(data);
      if (!completedSteps.includes(6)) {
        setCompletedSteps((prev) => [...prev, 6]);
      }
    } catch (err) {
      console.warn("Failed to reach /api/analyze, using local fallback:", err);
    } finally {
      setIsGenAILoading(false);
    }
  };

  const launchPipelineStep = (stepNumber: number = 1) => {
    setViewMode("pipeline");
    setCurrentStep(stepNumber);
  };

  const handleLaunchFreeDemo = () => {
    setShowSplash(false);
    if (!isAuthenticated) {
      login("free.guest@maintenaiq.com", "Maintenance Engineer");
    }
    setShowLoginPage(false);
    setViewMode("dashboard");
    addToast("Welcome to MaintenAIQ Platform", "success");
  };

  const handleOpenLoginFromSplash = () => {
    setShowSplash(false);
    setShowLoginPage(true);
  };

  // Render Animated Splash Screen on First Entry
  if (showSplash) {
    return (
      <IntroSplashScreen
        onEnterApp={handleLaunchFreeDemo}
        onGoToLogin={handleOpenLoginFromSplash}
      />
    );
  }

  // Render LoginPage if explicitly opened
  if (showLoginPage) {
    return (
      <div>
        <LoginPage
          onLoginSuccess={() => {
            setShowLoginPage(false);
            setViewMode("dashboard");
            addToast("Signed in to MaintenAIQ Operations Dashboard", "success");
          }}
          onBack={() => setShowLoginPage(false)}
        />
      </div>
    );
  }

  // Render Landing Page if viewMode is "landing"
  if (viewMode === "landing") {
    return (
      <LandingPage
        onGoToLogin={() => setShowLoginPage(true)}
        onGoToDashboard={handleLaunchFreeDemo}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans animate-fade-in">
      
      {/* Top App Header */}
      <Header
        hasApiKey={Boolean(apiKey)}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        onLoadSampleData={loadSampleData}
        onOpenManualEntry={() => setIsManualEntryModalOpen(true)}
        onResetData={resetData}
        recordCount={records.length}
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
      />

      {/* Main Container */}
      <main className="pb-24">
        
        {/* VIEW MODE 1: EXECUTIVE DASHBOARD */}
        {viewMode === "dashboard" && (
          <div className="space-y-6 animate-fade-in-up">
            {/* Equipment Fleet Selector */}
            <div className="max-w-7xl mx-auto px-6 pt-6">
              <EquipmentSelector
                selectedId={selectedEquipment.id}
                onSelectEquipment={handleSelectEquipment}
              />
            </div>

            <DashboardOverview
              records={records}
              prediction={prediction}
              genAIResult={genAIResult}
              onLaunchPipeline={launchPipelineStep}
              onLoadSampleData={loadSampleData}
            />
          </div>
        )}

        {/* VIEW MODE 2: STEP-BY-STEP GUIDED PIPELINE ("Bari-Bari" Work Flow) */}
        {viewMode === "pipeline" && (
          <div className="animate-fade-in-up">
            {/* Stepper Header Bar */}
            <StepNavigation
              currentStep={currentStep}
              onSelectStep={setCurrentStep}
              completedSteps={completedSteps}
            />

            {/* Active Pipeline Module Render */}
            <div className="pt-4">
              {currentStep === 1 && (
                <UploadSection
                  records={records}
                  onDataLoaded={handleDataLoaded}
                  onLoadSample={loadSampleData}
                  onRunPipeline={() => {
                    if (!completedSteps.includes(1)) setCompletedSteps((prev) => [...prev, 1]);
                    setCurrentStep(2);
                  }}
                />
              )}

              {currentStep === 2 && (
                <ValidationSection validation={validation} records={records} />
              )}

              {currentStep === 3 && (
                <CleaningSection
                  records={records}
                  isCleaned={isCleaned}
                  onCleanData={handleCleanData}
                />
              )}

              {currentStep === 4 && (
                <EDASection records={records} />
              )}

              {currentStep === 5 && (
                <PredictionSection prediction={prediction} />
              )}

              {currentStep === 6 && (
                <GenAISection
                  records={records}
                  genAIResult={genAIResult}
                  isLoading={isGenAILoading}
                  onGenerate={() => runGenAIAnalysis(records, apiKey)}
                  hasApiKey={Boolean(apiKey)}
                  onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
                />
              )}

              {currentStep === 7 && (
                <ChatbotSection records={records} apiKey={apiKey} />
              )}

              {currentStep === 8 && (
                <ReportSection
                  records={records}
                  prediction={prediction}
                  genAIResult={genAIResult}
                />
              )}

              {/* Bottom Wizard Prev / Next Action Controls */}
              <div className="max-w-6xl mx-auto px-6 mt-6 flex items-center justify-between border-t border-slate-800 pt-6">
                <button
                  onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
                  disabled={currentStep === 1}
                  className="bg-slate-900 hover:bg-slate-800 disabled:opacity-30 border border-slate-700 text-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Step ({currentStep > 1 ? PIPELINE_STEPS[currentStep - 2].title : ""})</span>
                </button>

                <div className="text-xs text-slate-400 font-mono">
                  Step {currentStep} of {PIPELINE_STEPS.length}
                </div>

                <button
                  onClick={() => setCurrentStep((prev) => Math.min(PIPELINE_STEPS.length, prev + 1))}
                  disabled={currentStep === PIPELINE_STEPS.length}
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 transition shadow-lg shadow-cyan-500/20 disabled:opacity-30"
                >
                  <span>Proceed to Next Step ({currentStep < PIPELINE_STEPS.length ? PIPELINE_STEPS[currentStep].title : ""})</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating Notifications */}
      <ToastNotification toasts={toasts} onDismiss={removeToast} />

      {/* Floating Omnipresent AI Assistant Chat Drawer */}
      <FloatingChatWidget records={records} apiKey={apiKey} />

      {/* API Key Modal */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        apiKey={apiKey}
        onSaveKey={saveApiKey}
      />

      {/* Manual Telemetry Entry Modal */}
      <ManualEntryModal
        isOpen={isManualEntryModalOpen}
        onClose={() => setIsManualEntryModalOpen(false)}
        onAddRecord={(record) => {
          setRecords((prev) => [record, ...prev]);
          const val = validateDataset([record, ...records]);
          setValidation(val);
          const pred = predictFailures([record, ...records]);
          setPrediction(pred);
          runGenAIAnalysis([record, ...records], apiKey);
          addToast(`Added custom telemetry record for ${record.machineId}`, "success");
        }}
      />
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MainAppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}