"use server"

import { forwardToGoogleSheet } from "./google-sheet";

export async function registerForProgram(values: any) {
  try {
    await forwardToGoogleSheet("program-registration", values)
    return { result: "success" }
  } catch (error) {
    console.error("Program registration error:", error)
    if (error instanceof Error) {
      return { result: "error", message: error.message }
    }
    return { result: "error", message: "An unknown error occurred." }
  }
}