import { NextResponse } from "next/server";
import { getExplanation } from "@/lib/geminiClient";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const topic = typeof body?.topic === "string" ? body.topic.trim() : "";

    if (!topic) {
      return NextResponse.json(
        { error: "Please enter a topic to continue." },
        { status: 400 }
      );
    }

    const explanation = await getExplanation(topic);
    return NextResponse.json({ explanation });
  } catch (error) {
    console.error("Explain API error:", error);

    const message =
      error instanceof Error ? error.message : "Failed to generate explanation. Please try again.";

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
