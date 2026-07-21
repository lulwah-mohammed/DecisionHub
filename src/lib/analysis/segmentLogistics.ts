import type { SalesRecord } from '@/types/sales'
import { groupSumBy, hasProfitData, marginsByKey } from './groupBy'

export interface BreakdownRow {
  name: string
  revenue: number
  profit: number
  margin: number
  orders: number
}

export interface SegmentLogisticsAnalysis {
  segments: BreakdownRow[]
  shipModes: BreakdownRow[]
}

function buildBreakdown(rows: SalesRecord[], keySelector: (row: SalesRecord) => string | undefined): BreakdownRow[] {
  const revenueByKey = groupSumBy(rows, keySelector, (row) => row.sales)
  const profitByKey = groupSumBy(rows, keySelector, (row) => row.profit ?? 0)
  const ordersByKey = groupSumBy(rows, keySelector, () => 1)
  const marginByKey = hasProfitData(rows) ? marginsByKey(rows, keySelector) : new Map<string, number>()

  return Array.from(revenueByKey, ([name, revenue]) => ({
    name,
    revenue,
    profit: profitByKey.get(name) ?? 0,
    margin: marginByKey.get(name) ?? 0,
    orders: ordersByKey.get(name) ?? 0,
  })).sort((a, b) => b.revenue - a.revenue)
}

export function analyzeSegmentLogistics(rows: SalesRecord[]): SegmentLogisticsAnalysis | null {
  if (rows.length === 0) return null

  return {
    segments: buildBreakdown(rows, (row) => row.segment),
    shipModes: buildBreakdown(rows, (row) => row.shipMode),
  }
}
