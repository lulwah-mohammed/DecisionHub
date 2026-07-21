import { useMemo } from 'react'
import { Boxes } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ModuleRecommendations } from '@/components/commercial/ModuleRecommendations'
import { hasProfitData, marginsByKey, toSortedEntries } from '@/lib/analysis/groupBy'
import { analyzePortfolio } from '@/lib/analysis/portfolio'
import type { Quadrant, QuadrantEntry } from '@/lib/analysis/quadrant'
import { formatCompactCurrency, formatPercent } from '@/lib/utils/formatters'
import type { SalesRecord } from '@/types/sales'

interface ProductPortfolioModuleProps {
  rows: SalesRecord[]
}

const quadrantOrder: Quadrant[] = ['stars', 'volume-drivers', 'growth-opportunities', 'underperformers']

const quadrantMeta: Record<
  Quadrant,
  { label: string; toneClass: string; description: string; guidance: (top: QuadrantEntry) => string }
> = {
  stars: {
    label: 'Stars',
    toneClass: 'border-success/30 bg-success/5',
    description: 'High revenue, high margin.',
    guidance: (top) =>
      `${top.name} leads this quadrant. Protect pricing and availability here — these lines carry the business.`,
  },
  'volume-drivers': {
    label: 'Volume Drivers',
    toneClass: 'border-border bg-muted/30',
    description: 'High revenue, lower margin.',
    guidance: (top) =>
      `${top.name} drives the most volume in this quadrant. Watch discounting closely — margin erosion here has an outsized impact.`,
  },
  'growth-opportunities': {
    label: 'Growth Opportunities',
    toneClass: 'border-chart-highlight/30 bg-chart-highlight/5',
    description: 'Low revenue, high margin.',
    guidance: (top) =>
      `${top.name} converts strongly but contributes little revenue. A candidate for additional sales or marketing investment.`,
  },
  underperformers: {
    label: 'Underperformers',
    toneClass: 'border-destructive/30 bg-destructive/5',
    description: 'Low revenue, low margin.',
    guidance: (top) => `${top.name} is the largest line in this quadrant. Reassess pricing, cost, or continued investment here.`,
  },
}

export function ProductPortfolioModule({ rows }: ProductPortfolioModuleProps) {
  const portfolio = useMemo(() => analyzePortfolio(rows), [rows])
  const fallback = useMemo(() => {
    if (portfolio || !hasProfitData(rows)) return null
    return toSortedEntries(marginsByKey(rows, (row) => row.subCategory), 'desc')
  }, [rows, portfolio])

  const grouped = useMemo(() => {
    if (!portfolio) return null
    const buckets = new Map<Quadrant, QuadrantEntry[]>()
    for (const quadrant of quadrantOrder) buckets.set(quadrant, [])
    for (const entry of portfolio.entries) buckets.get(entry.quadrant)?.push(entry)
    for (const entries of buckets.values()) entries.sort((a, b) => b.revenue - a.revenue)
    return buckets
  }, [portfolio])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-foreground">Product Portfolio</h2>
        <p className="text-sm text-muted-foreground">Which products deserve investment?</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Boxes className="size-4 text-muted-foreground" />
            Portfolio Quadrant
          </CardTitle>
          {portfolio && (
            <CardDescription>
              Sub-categories split by median revenue ({formatCompactCurrency(portfolio.revenueMedian)}) and median
              margin ({formatPercent(portfolio.marginMedian)}).
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          {grouped ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {quadrantOrder.map((quadrant) => {
                const entries = grouped.get(quadrant) ?? []
                const meta = quadrantMeta[quadrant]
                return (
                  <div key={quadrant} className={`flex flex-col gap-3 rounded-lg border p-4 ${meta.toneClass}`}>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-foreground">{meta.label}</span>
                      <span className="text-xs text-muted-foreground">{meta.description}</span>
                    </div>
                    <ul className="flex flex-col gap-1.5">
                      {entries.map((entry) => (
                        <li key={entry.name} className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-foreground">{entry.name}</span>
                          <span className="tabular-nums text-muted-foreground">
                            {formatCompactCurrency(entry.revenue)} · {formatPercent(entry.margin)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {entries.length > 0 && <p className="text-xs text-foreground/80">{meta.guidance(entries[0])}</p>}
                  </div>
                )
              })}
            </div>
          ) : fallback ? (
            <div className="flex flex-col gap-2">
              <p className="text-sm text-muted-foreground">
                Fewer than four sub-categories are present, so a quadrant comparison isn't meaningful. Ranked by
                margin instead:
              </p>
              <ul className="flex flex-col gap-1.5">
                {fallback.map((entry) => (
                  <li key={entry.name} className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-medium text-foreground">{entry.name}</span>
                    <span className="tabular-nums text-muted-foreground">{formatPercent(entry.value)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              This dataset has no Profit column, so portfolio quadrants can't be calculated.
            </p>
          )}
        </CardContent>
      </Card>
      <ModuleRecommendations rows={rows} businessArea="Product Portfolio" />
    </div>
  )
}
