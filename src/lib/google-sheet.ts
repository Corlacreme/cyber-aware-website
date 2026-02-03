// src/lib/google-sheet.ts
import { NextResponse } from "next/server";

/**
 * Forwards form data to a Google Apps Script endpoint.
 * @param formType - The type of form being submitted (e.g., 'ai-shield', 'program').
 * @param body - The body of the request, containing the form data.
 * @returns A NextResponse object with the result of the operation.
 */
export async function forwardToGoogleSheet(formType: string, body: any) {
  const appScriptUrl = process.env.APPS_SCRIPT_URL;

  if (!appScriptUrl) {
    console.error("APPS_SCRIPT_URL is not defined in environment variables.");
    return NextResponse.json(
      { message: "Server configuration error." },
      { status: 500 }
    );
  }

  // Sanitize body to convert arrays to comma-separated strings for Google Sheets.
  const sanitizedBody: Record<string, any> = { ...body };
  for (const key in sanitizedBody) {
    if (Array.isArray(sanitizedBody[key])) {
      sanitizedBody[key] = sanitizedBody[key].join(", ");
    }
  }

  let response;
  try {
    response = await fetch(appScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "follow",
      body: JSON.stringify({ ...sanitizedBody, formType }),
    });
  } catch (fetchError: any) {
    console.error("Fetch to Apps Script failed:", fetchError);
    return NextResponse.json({ status: "error", message: "Failed to connect to Google Apps Script.", details: fetchError.message }, { status: 502 });
  }

  const contentType = response.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    const result = await response.json();
    return NextResponse.json(result, { status: response.status });
  } else {
    const textResult = await response.text();
    console.error("Non-JSON response from Google Apps Script:", textResult);
    return NextResponse.json({ message: "Error forwarding data to the endpoint.", error: textResult }, { status: 500 });
  }
}