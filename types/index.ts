export interface SensorRecord {
  id: string;
  machineId: string;
  airTemp: number;
  processTemp: number;
  rotationalSpeed: number;
  torque: number;
  toolWear: number;
  vibration?: number;
  failure: number; // 0 or 1
  failureType?: string;
  timestamp?: string;
}

export interface ValidationSummary {
  totalRows: number;
  totalColumns: number;
  missingValues: number;
  duplicates: number;
  anomaliesCount: number;
  qualityScore: number; // 0-100%
  columnTypes: { [key: string]: string };
}

export interface PredictionResult {
  overallHealth: "Normal" | "Warning" | "Critical";
  avgFailureProbability: number;
  highRiskCount: number;
  estimatedRULHours: number;
  machinePredictions: {
    machineId: string;
    probability: number;
    health: "Normal" | "Warning" | "Critical";
    topRiskFactor: string;
    rulHours: number;
  }[];
  featureImportances: { feature: string; importance: number }[];
}

export interface GenAIAnalysisResult {
  summary: string;
  rootCause: string;
  recommendations: string[];
  preventativeActions: string[];
  estimatedCostSavings: string;
  latencyMs?: number;
  usedFallback?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "Plant Lead" | "Maintenance Engineer" | "Reliability Specialist";
  plantLocation: string;
  avatar: string;
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  location: string;
  status: "Operational" | "Warning" | "Critical Maintenance";
  healthScore: number;
  lastServiced: string;
}

export type ViewMode = "landing" | "dashboard" | "pipeline";

export interface Toast {
  id: string;
  message: string;
  type: "success" | "info" | "warning" | "error";
}

