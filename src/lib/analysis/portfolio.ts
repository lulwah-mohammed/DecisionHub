import type { SalesRecord } from '@/types/sales'
import { groupSumBy, hasProfitData, marginsByKey } from './groupBy'
import { classifyByQuadrant, type QuadrantEntry } from './quadrant'

export interface PortfolioAnalysis {
  entries: QuadrantEntry[]
  revenueMedian: number
  marginMedian: number
}

const MIN_SUB_CATEGORIES = 4

export function analyzePortfolio(rows: SalesRecord[]): PortfolioAnalysis | null {
  if (!hasProfitData(rows)) return null

  const revenueBySubCategory = groupSumBy(rows, (row) => row.subCategory, (row) => row.sales)
  const marginsBySubCategory = marginsByKey(rows, (row) => row.subCategory)

  if (revenueBySubCategory.size < MIN_SUB_CATEGORIES) return null

  const entries = Array.from(revenueBySubCategory, ([name, revenue]) => ({
    name,
    revenue,
    margin: marginsBySubCategory.get(name) ?? 0,
  }))

  return classifyByQuadrant(entries)
}
