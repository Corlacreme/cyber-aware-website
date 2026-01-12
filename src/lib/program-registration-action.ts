"use server"

import * as z from "zod"
import { forwardToGoogleSheet } from "./google-sheet";

export async function registerForProgram(values: any) {
  try {
    await forwardToGoogleSheet("program-registration", values)
    return { result: "success" }
  } catch (error) {
    console.error("Program registration error:", error)
    if (error instanceof z.ZodError) {
      return { result: "error", message: error.errors[0]?.message ?? "Validation error" }
    }
    return { result: "error", message: "An unknown error occurred." }
  }
}