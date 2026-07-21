import type { SalesRecord } from '@/types/sales'
import { groupSumBy, hasProfitData, highestEntry, lowestEntry, marginsByKey, type NamedValue } from './groupBy'
import { classifyByQuadrant, type Quadrant } from './quadrant'

export interface RegionRow {
  name: string
  revenue: number
  profit: number
  margin: number
  discountDependency: number
  quadrant: Quadrant
}

export interface RegionalAnalysis {
  regions: RegionRow[]
  bestRegion: NamedValue | null
  weakestRegion: NamedValue | null
  opportunityRegion: NamedValue | null
  mostProfitableRegion: NamedValue | null
}

export interface SubCategoryBreakdownRow {
  name: string
  revenue: number
  margin: number
  discountDependency: number
}

function discountDependencyByKey(
  rows: SalesRecord[],
  keySelector: (row: SalesRecord) => string | undefined,
): Map<string, number> {
  const totalOrders = groupSumBy(rows, keySelector, () => 1)
  const discountedOrders = groupSumBy(
    rows.filter((row) => row.discount > 0),
    keySelector,
    () => 1,
  )
  const dependency = new Map<string, number>()
  for (const [key, total] of totalOrders) {
    dependency.set(key, total === 0 ? 0 : ((discountedOrders.get(key) ?? 0) / total) * 100)
  }
  return dependency
}

export function analyzeRegional(rows: SalesRecord[]): RegionalAnalysis | null {
  const revenueByRegion = groupSumBy(rows, (row) => row.region, (row) => row.sales)
  if (revenueByRegion.size === 0) return null

  const profitByRegion = groupSumBy(rows, (row) => row.region, (row) => row.profit ?? 0)
  const dependencyByRegion = discountDependencyByKey(rows, (row) => row.region)
  const hasProfit = hasProfitData(rows)
  const marginsByRegion = hasProfit ? marginsByKey(rows, (row) => row.region) : new Map<string, number>()

  const quadrantInput = Array.from(revenueByRegion, ([name, revenue]) => ({
    name,
    revenue,
    margin: marginsByRegion.get(name) ?? 0,
  }))
  const { entries: quadrantEntries } = hasProfit && revenueByRegion.size >= 2
    ? classifyByQuadrant(quadrantInput)
    : { entries: quadrantInput.map((entry) => ({ ...entry, quadrant: 'underperformers' as Quadrant })) }

  const regions: RegionRow[] = quadrantEntries.map((entry) => ({
    name: entry.name,
    revenue: entry.revenue,
    profit: profitByRegion.get(entry.name) ?? 0,
    margin: entry.margin,
    discountDependency: dependencyByRegion.get(entry.name) ?? 0,
    quadrant: entry.quadrant,
  }))

  const bestRegion = highestEntry(revenueByRegion)
  const opportunityCandidates = hasProfit
    ? toRankedOpportunity(regions)
    : null

  return {
    regions,
    bestRegion,
    weakestRegion: hasProfit && marginsByRegion.size >= 2 ? lowestEntry(marginsByRegion) : null,
    opportunityRegion: opportunityCandidates,
    mostProfitableRegion: hasProfit && marginsByRegion.size >= 2 ? highestEntry(marginsByRegion) : null,
  }
}

function toRankedOpportunity(regions: RegionRow[]): NamedValue | null {
  const opportunities = regions.filter((region) => region.quadrant === 'growth-opportunities')
  if (opportunities.length === 0) return null
  const best = opportunities.reduce((top, region) => (region.margin > top.margin ? region : top))
  return { name: best.name, value: best.margin }
}

/** Drill-down: sub-category breakdown for a single region, reusing the same aggregation primitives. */
export function analyzeRegionSubCategories(rows: SalesRecord[], region: string): SubCategoryBreakdownRow[] {
  const regionRows = rows.filter((row) => row.region === region)
  const revenueByName = groupSumBy(regionRows, (row) => row.subCategory, (row) => row.sales)
  const marginsByName = hasProfitData(regionRows) ? marginsByKey(regionRows, (row) => row.subCategory) : new Map()
  const dependencyByName = discountDependencyByKey(regionRows, (row) => row.subCategory)

  return Array.from(revenueByName, ([name, revenue]) => ({
    name,
    revenue,
    margin: marginsByName.get(name) ?? 0,
    discountDependency: dependencyByName.get(name) ?? 0,
  })).sort((a, b) => b.revenue - a.revenue)
}
