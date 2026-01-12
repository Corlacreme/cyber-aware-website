import { NextRequest, NextResponse } from "next/server";
import { forwardToGoogleSheet } from "./google-sheet";

/**
 *  * Centralized handler for form submissions across API routes.
 *  * Forwards data to Google Sheets via proxy.
 *  *
 *  * @param formType - Identifier (ai-shield, contact, etc.)
 *  * @param request - NextRequest with JSON body
 *  * @returns NextResponse success/error
 *  */

export async function handleFormSubmission(formType: string, request: NextRequest) {
      try {
        const body = await request.json();
        return await forwardToGoogleSheet(formType, body);
      } catch (error) {
        console.error(`[${formType}] API Route Error:`, error);
    return NextResponse.json({ message: "An internal server error occurred." }, { status: 500 });
  }
}