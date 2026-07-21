import type { SalesRecord } from '@/types/sales'
import { groupSumBy, hasProfitData, highestEntry, lowestEntry, marginsByKey } from './groupBy'
import { profitMargin, totalRevenue } from './kpis'

export type HealthStatus = 'healthy' | 'needs-attention' | 'critical'

export interface HealthDimension {
  key: 'revenueHealth' | 'profitability' | 'commercialDiscipline' | 'regionalBalance'
  label: string
  question: string
  score: number
}

export interface BusinessHealth {
  score: number | null
  status: HealthStatus | null
  dimensions: HealthDimension[]
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function statusFor(score: number): HealthStatus {
  if (score >= 70) return 'healthy'
  if (score >= 40) return 'needs-attention'
  return 'critical'
}

export function calculateBusinessHealth(rows: SalesRecord[]): BusinessHealth {
  if (rows.length === 0 || !hasProfitData(rows)) {
    return { score: null, status: null, dimensions: [] }
  }

  const dimensions: HealthDimension[] = []

  const revenue = totalRevenue(rows)
  const marginsBySubCategory = marginsByKey(rows, (row) => row.subCategory)
  const revenueBySubCategory = groupSumBy(rows, (row) => row.subCategory, (row) => row.sales)
  let negativeMarginRevenue = 0
  for (const [name, margin] of marginsBySubCategory) {
    if (margin < 0) negativeMarginRevenue += revenueBySubCategory.get(name) ?? 0
  }
  const negativeMarginShare = revenue === 0 ? 0 : (negativeMarginRevenue / revenue) * 100
  dimensions.push({
    key: 'revenueHealth',
    label: 'Revenue Health',
    question: 'How much of our revenue comes from profitable lines?',
    score: clamp(100 - (negativeMarginShare * 100) / 25, 0, 100),
  })

  const margin = profitMargin(rows)
  if (margin !== null) {
    dimensions.push({
      key: 'profitability',
      label: 'Profitability',
      question: 'How much profit do we make per dollar of sales?',
      score: clamp((margin / 20) * 100, 0, 100),
    })
  }

  const discounted = rows.filter((row) => row.discount > 0)
  const fullPrice = rows.filter((row) => row.discount === 0)
  if (discounted.length > 0 && fullPrice.length > 0) {
    const discountedMargin = profitMargin(discounted) ?? 0
    const fullPriceMargin = profitMargin(fullPrice) ?? 0
    const gap = fullPriceMargin - discountedMargin
    dimensions.push({
      key: 'commercialDiscipline',
      label: 'Commercial Discipline',
      question: 'Is discounting under control?',
      score: clamp(100 - (gap / 45) * 100, 0, 100),
    })
  }

  const marginsByRegion = marginsByKey(rows, (row) => row.region)
  if (marginsByRegion.size >= 2) {
    const best = highestEntry(marginsByRegion)
    const worst = lowestEntry(marginsByRegion)
    if (best && worst) {
      const spread = best.value - worst.value
      dimensions.push({
        key: 'regionalBalance',
        label: 'Regional Balance',
        question: 'Are all markets performing consistently?',
        score: clamp(100 - (spread / 15) * 100, 0, 100),
      })
    }
  }

  if (dimensions.length === 0) {
    return { score: null, status: null, dimensions: [] }
  }

  const score = Math.round(dimensions.reduce((total, dimension) => total + dimension.score, 0) / dimensions.length)

  return { score, status: statusFor(score), dimensions }
}
