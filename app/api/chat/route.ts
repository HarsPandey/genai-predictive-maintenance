import { NextResponse } from "next/server";
import { sendChatMessage } from "@/lib/geminiService";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userQuery, history, records, apiKey } = body;

    if (!userQuery) {
      return NextResponse.json({ error: "Missing user query" }, { status: 400 });
    }

    const replyText = await sendChatMessage(userQuery, history || [], records || [], apiKey);
    return NextResponse.json({ reply: replyText });
  } catch (error: any) {
    console.error("API /api/chat error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process chat message" },
      { status: 500 }
    );
  }
}
