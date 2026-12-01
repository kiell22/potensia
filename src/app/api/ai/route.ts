// Redirect ke sub-routes yang lebih spesifik
// /api/ai/chatbot  — chatbot investor
// /api/ai/ringkasan — ringkasan profil
// /api/ai/skor     — skor kelayakan

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    endpoints: [
      "POST /api/ai/chatbot",
      "POST /api/ai/ringkasan",
      "POST /api/ai/skor",
    ],
  });
}
