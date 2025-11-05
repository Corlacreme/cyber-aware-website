import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const appScriptUrl = process.env.APPS_SCRIPT_URL;

    if (!appScriptUrl) {
      console.error("APPS_SCRIPT_URL is not defined in environment variables.");
      return NextResponse.json(
        { message: "Server configuration error." },
        { status: 500 }
      );
    }

    // Forward the data to Google Apps Script
    const response = await fetch(appScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      redirect: "follow",
      // Add a formType to distinguish submissions in your Google Sheet
      body: JSON.stringify({ ...body, formType: "ai-shield" }),
    });

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const result = await response.json();
      return NextResponse.json(result, { status: response.status });
    } else {
      const textResult = await response.text();
      console.error("Non-JSON response from Google Apps Script:", textResult);
      return NextResponse.json(
        { message: "Error forwarding data to the endpoint.", error: textResult },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json({ message: "An internal server error occurred." }, { status: 500 });
  }
}