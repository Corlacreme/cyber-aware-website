export type HudsonRockQueryType = "email" | "username" | "domain" | "ip"

const HUDSON_ROCK_BASE_URL = "https://cavalier.hudsonrock.com/api/json/v2/osint-tools"

const HUDSON_ROCK_ENDPOINTS: Record<HudsonRockQueryType, string> = {
  email: "search-by-email",
  username: "search-by-username",
  domain: "search-by-domain",
  ip: "search-by-ip",
}

const HUDSON_ROCK_LABELS: Record<HudsonRockQueryType, string> = {
  email: "Email",
  username: "Username",
  domain: "Domain",
  ip: "IP Address",
}

type HudsonRockFetchResult = {
  ok: boolean
  status?: number
  data: any
}

export function buildHudsonRockUrl(type: HudsonRockQueryType, value: string) {
  const endpoint = HUDSON_ROCK_ENDPOINTS[type]
  const url = new URL(`${HUDSON_ROCK_BASE_URL}/${endpoint}`)
  url.searchParams.set(type, value)

  return url.toString()
}

export function buildHudsonRockHeaders() {
  const headers: Record<string, string> = {
    "User-Agent": "CyberAware-Security-Check",
  }

  return headers
}

export async function fetchHudsonRock(type: HudsonRockQueryType, value: string): Promise<HudsonRockFetchResult> {
  const url = buildHudsonRockUrl(type, value)
  const response = await fetch(url, { headers: buildHudsonRockHeaders() })

  if (response.status === 404) {
    return { ok: true, status: response.status, data: null }
  }

  if (!response.ok) {
    return { ok: false, status: response.status, data: null }
  }

  const data = await response.json().catch(() => null)
  return { ok: true, status: response.status, data }
}

function addEntries(target: any[], candidate: any) {
  if (!candidate) return
  if (Array.isArray(candidate)) {
    target.push(...candidate)
  } else if (typeof candidate === "object") {
    target.push(candidate)
  }
}

function normalizeDate(value: any): string | undefined {
  if (!value) return undefined
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return undefined
  return date.toISOString()
}

export function mapHudsonRockFindings(
  payload: any,
  queryType: HudsonRockQueryType,
  queryValue: string
) {
  if (!payload) return []

  const entries: any[] = []
  addEntries(entries, payload?.stealers)
  addEntries(entries, payload?.data?.stealers)
  addEntries(entries, payload?.results)
  addEntries(entries, payload?.data)
  addEntries(entries, payload?.items)
  addEntries(entries, payload?.entries)

  if (entries.length === 0) {
    const count = payload?.count ?? payload?.total ?? payload?.matches
    if (typeof count === "number" && count > 0) {
      return [
        {
          Name: "Hudson Rock OSINT Match",
          DataClasses: [HUDSON_ROCK_LABELS[queryType]],
          BreachDate: new Date().toISOString(),
          Description: `Hudson Rock reported ${count} match(es) for ${HUDSON_ROCK_LABELS[queryType].toLowerCase()} ${queryValue}.`,
        },
      ]
    }

    if (payload?.found === true) {
      return [
        {
          Name: "Hudson Rock OSINT Match",
          DataClasses: [HUDSON_ROCK_LABELS[queryType]],
          BreachDate: new Date().toISOString(),
          Description: `Hudson Rock reported a match for ${HUDSON_ROCK_LABELS[queryType].toLowerCase()} ${queryValue}.`,
        },
      ]
    }

    return []
  }

  return entries.map((entry: any) => {
    const label = HUDSON_ROCK_LABELS[queryType]
    const dataClasses = new Set<string>([label])

    if (entry.email) dataClasses.add("Email")
    if (entry.username) dataClasses.add("Username")
    if (entry.domain) dataClasses.add("Domain")
    if (entry.ip || entry.ip_address) dataClasses.add("IP Address")
    if (entry.password) dataClasses.add("Password")
    if (entry.computer_name) dataClasses.add("Device Name")
    if (entry.operating_system) dataClasses.add("Operating System")
    if (entry.malware_path) dataClasses.add("Malware")

    const breachDate = normalizeDate(
      entry.date_compromised || entry.date || entry.timestamp || entry.last_seen || entry.first_seen
    )

    const descriptionParts: string[] = []
    if (entry.malware_path) descriptionParts.push(`Malware: ${entry.malware_path}`)
    if (entry.operating_system) descriptionParts.push(`OS: ${entry.operating_system}`)
    if (entry.computer_name) descriptionParts.push(`Device: ${entry.computer_name}`)
    if (entry.source) descriptionParts.push(`Source: ${entry.source}`)

    const description =
      descriptionParts.length > 0
        ? descriptionParts.join(". ")
        : `Hudson Rock reported a match for ${label.toLowerCase()} ${queryValue}.`

    return {
      Name: entry.name || entry.title || "Hudson Rock OSINT Match",
      DataClasses: Array.from(dataClasses),
      BreachDate: breachDate,
      Description: description,
    }
  })
}
