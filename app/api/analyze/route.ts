import { NextResponse } from "next/server";
import { generateGenAIAnalysis } from "@/lib/geminiService";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { records, apiKey } = body;

    if (!records || !Array.isArray(records)) {
      return NextResponse.json({ error: "Invalid sensor records array" }, { status: 400 });
    }

    const result = await generateGenAIAnalysis(records, apiKey);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("API /api/analyze error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate GenAI analysis" },
      { status: 500 }
    );
  }
}
