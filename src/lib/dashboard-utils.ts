export const computeInsightConfidence = (dashboard: {
  metrics?: any[]
  alerts?: any[]
  assets?: any[]
  darkWebHits?: any[]
  inferredAnalysis?: any
  threatPersonas?: any[]
}) => {
  let score = 50

  if (dashboard.metrics?.length) score += 10
  if (dashboard.alerts?.length) score += 5
  if (dashboard.assets?.length) score += 5
  if (dashboard.darkWebHits?.length) score += 5
  if (dashboard.inferredAnalysis) score += 15
  if (dashboard.threatPersonas?.length) score += 10

  score = Math.min(95, score)

  const label = score >= 80 ? "High" : score >= 60 ? "Moderate" : "Low"
  return { score, label }
}