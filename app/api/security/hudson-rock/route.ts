import { NextRequest, NextResponse } from "next/server"
import { llmCache } from "@/src/lib/cache"
import { createHmac } from "crypto"
import {
  fetchHudsonRock,
  mapHudsonRockFindings,
  HudsonRockQueryType,
} from "@/src/lib/hudson-rock"

const QUERY_TYPES: HudsonRockQueryType[] = ["email", "username", "domain", "ip"]

type HudsonRockQuery = {
  type: HudsonRockQueryType
  value: string
}

function buildHudsonRockCacheKey(type: HudsonRockQueryType, value: string) {
  const cacheSecret = process.env.CACHE_SECRET || "hudson-rock-cache"
  const digest = createHmac("sha256", cacheSecret)
    .update(`${type}:${value}`)
    .digest("hex")
  return `hudson-rock:${type}:${digest}`
}

function resolveHudsonRockQuery(payload: Record<string, any>): HudsonRockQuery | null {
  const explicitType = typeof payload.type === "string" ? payload.type.toLowerCase() : ""
  const explicitValue = typeof payload.query === "string" ? payload.query.trim() : ""

  if (
    explicitType &&
    explicitValue &&
    QUERY_TYPES.includes(explicitType as HudsonRockQueryType)
  ) {
    return {
      type: explicitType as HudsonRockQueryType,
      value: explicitValue,
    }
  }

  for (const type of QUERY_TYPES) {
    const value = payload[type]
    if (typeof value === "string" && value.trim()) {
      return { type, value: value.trim() }
    }
  }

  return null
}

async function handleHudsonRockLookup(type: HudsonRockQueryType, value: string) {
  const cacheKey = buildHudsonRockCacheKey(type, value)
  const cachedResult = llmCache.get(cacheKey)
  if (cachedResult) {
    return NextResponse.json({
      query: { type, value },
      ...cachedResult,
      metadata: { cacheKey, cached: true },
    })
  }

  const result = await fetchHudsonRock(type, value)
  if (!result.ok) {
    return NextResponse.json(
      {
        error: "Hudson Rock request failed",
        status: result.status || 500,
      },
      { status: result.status || 500 },
    )
  }

  const findings = mapHudsonRockFindings(result.data, type, value)
  const responseData = {
    results: findings,
    summary: { matches: findings.length },
  }

  llmCache.set(cacheKey, responseData, { customTTL: 600000 })

  return NextResponse.json({
    query: { type, value },
    ...responseData,
    metadata: { cacheKey, cached: false },
  })
}

/**
 * GET /api/security/hudson-rock
 * Query Hudson Rock OSINT tools by email, username, domain, or IP
 */
export const GET = async (request: NextRequest) => {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = resolveHudsonRockQuery({
      type: searchParams.get("type"),
      query: searchParams.get("query"),
      email: searchParams.get("email"),
      username: searchParams.get("username"),
      domain: searchParams.get("domain"),
      ip: searchParams.get("ip"),
    })

    if (!query) {
      return NextResponse.json(
        { error: "Query type and value are required." },
        { status: 400 },
      )
    }

    return handleHudsonRockLookup(query.type, query.value)
  } catch (error) {
    console.error("Hudson Rock GET failed:", error)
    return NextResponse.json(
      { error: "An unknown API error occurred." },
      { status: 500 },
    )
  }
}

/**
 * POST /api/security/hudson-rock
 * Query Hudson Rock OSINT tools by email, username, domain, or IP
 */
export const POST = async (request: NextRequest) => {
  try {
    const body = await request.json()
    const query = resolveHudsonRockQuery(body || {})

    if (!query) {
      return NextResponse.json(
        { error: "Query type and value are required." },
        { status: 400 },
      )
    }

    return handleHudsonRockLookup(query.type, query.value)
  } catch (error) {
    console.error("Hudson Rock POST failed:", error)
    return NextResponse.json(
      { error: "An unknown API error occurred." },
      { status: 500 },
    )
  }
}
