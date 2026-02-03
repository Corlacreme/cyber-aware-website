// app/api/register/feedback/route.ts
import { NextResponse } from "next/server";
import { forwardToGoogleSheet } from "@/src/lib/google-sheet";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return await forwardToGoogleSheet("feedback", body);
  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json({ message: "An internal server error occurred." }, { status: 500 });
  }
}