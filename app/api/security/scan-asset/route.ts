import { NextRequest, NextResponse } from "next/server"
import { withErrorHandling, errorManager } from "@/src/lib/security-utils"
import { scanSingleAsset } from "@/src/lib/data-aggregator"

async function scanAsset(request: NextRequest) {
  const body = await request.json()

  if (!body.type || !body.name) {
    throw errorManager.createValidationError("asset", "Asset type and name are required.")
  }

  const result = await scanSingleAsset(body)
  return NextResponse.json(result)
}

export const POST = withErrorHandling(scanAsset, "scan-asset")