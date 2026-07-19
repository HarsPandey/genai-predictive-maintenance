import UploadSection from "@/components/UploadSection";
import ValidationSection from "@/components/ValidationSection";
import CleaningSection from "@/components/CleaningSection";
import EDASection from "@/components/EDASection";
import PredictionSection from "@/components/PredictionSection";
import GenAISection from "@/components/GenAISection";
import ReportSection from "@/components/ReportSection";
import ChatbotSection from "@/components/ChatbotSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <section className="py-10 text-center">
        <h1 className="text-5xl font-bold text-cyan-400">
          GenAI Predictive Maintenance
        </h1>

        <p className="mt-4 text-gray-300 text-lg">
          Upload your machine sensor data and let AI predict failures,
          analyze the causes, and generate maintenance recommendations.
        </p>
      </section>

      <UploadSection />

      <ValidationSection />

      <CleaningSection />

      <EDASection />

      <PredictionSection />

      <GenAISection />

      <ReportSection />

      <ChatbotSection />

    </main>
  );
}