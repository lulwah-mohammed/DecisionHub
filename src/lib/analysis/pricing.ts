import type { SalesRecord } from '@/types/sales'
import { hasProfitData, marginsByKey, toSortedEntries, type NamedValue } from './groupBy'
import { profitMargin } from './kpis'

export interface DiscountTier {
  tier: number
  margin: number
}

export interface PricingAnalysis {
  fullPriceMargin: number
  discountedMargin: number
  discountTiers: DiscountTier[]
  categoryMargins: NamedValue[]
  subCategoryMargins: NamedValue[]
  negativeMarginLines: NamedValue[]
}

export function analyzePricing(rows: SalesRecord[]): PricingAnalysis | null {
  if (!hasProfitData(rows)) return null

  const fullPrice = rows.filter((row) => row.discount === 0)
  const discounted = rows.filter((row) => row.discount > 0)
  if (fullPrice.length === 0 || discounted.length === 0) return null

  const tierMargins = marginsByKey(discounted, (row) => String(Math.round(row.discount * 100)))
  const discountTiers = Array.from(tierMargins, ([tier, margin]) => ({ tier: Number(tier), margin })).sort(
    (a, b) => a.tier - b.tier,
  )

  const subCategoryMargins = toSortedEntries(marginsByKey(rows, (row) => row.subCategory), 'desc')

  return {
    fullPriceMargin: profitMargin(fullPrice) ?? 0,
    discountedMargin: profitMargin(discounted) ?? 0,
    discountTiers,
    categoryMargins: toSortedEntries(marginsByKey(rows, (row) => row.category), 'desc'),
    subCategoryMargins,
    negativeMarginLines: subCategoryMargins.filter((entry) => entry.value < 0).sort((a, b) => a.value - b.value),
  }
}
