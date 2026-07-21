export type Quadrant = 'stars' | 'growth-opportunities' | 'volume-drivers' | 'underperformers'

export interface QuadrantEntry {
  name: string
  revenue: number
  margin: number
  quadrant: Quadrant
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid]
}

/**
 * Classifies entries into a business quadrant matrix using a median split on
 * both axes. Median (not mean) so a few high-revenue or high-margin outliers
 * can't drag the split away from the bulk of the population.
 */
export function classifyByQuadrant(
  entries: { name: string; revenue: number; margin: number }[],
): { entries: QuadrantEntry[]; revenueMedian: number; marginMedian: number } {
  const revenueMedian = median(entries.map((entry) => entry.revenue))
  const marginMedian = median(entries.map((entry) => entry.margin))

  const classified = entries.map((entry) => {
    const highRevenue = entry.revenue >= revenueMedian
    const highMargin = entry.margin >= marginMedian
    let quadrant: Quadrant
    if (highRevenue && highMargin) quadrant = 'stars'
    else if (!highRevenue && highMargin) quadrant = 'growth-opportunities'
    else if (highRevenue && !highMargin) quadrant = 'volume-drivers'
    else quadrant = 'underperformers'
    return { ...entry, quadrant }
  })

  return { entries: classified, revenueMedian, marginMedian }
}
