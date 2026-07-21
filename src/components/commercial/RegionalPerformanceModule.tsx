import { useMemo, useState } from 'react'
import { ChevronDown, Map } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { KpiCard } from '@/components/kpi/KpiCard'
import { ModuleRecommendations } from '@/components/commercial/ModuleRecommendations'
import { analyzeRegional, analyzeRegionSubCategories } from '@/lib/analysis/regional'
import { cn } from '@/lib/utils'
import { formatCompactCurrency, formatPercent } from '@/lib/utils/formatters'
import type { SalesRecord } from '@/types/sales'

interface RegionalPerformanceModuleProps {
  rows: SalesRecord[]
}

function RegionDrilldown({ rows, region }: { rows: SalesRecord[]; region: string }) {
  const breakdown = useMemo(() => analyzeRegionSubCategories(rows, region), [rows, region])
  if (breakdown.length === 0) return null

  return (
    <table className="w-full text-xs">
      <thead>
        <tr className="border-b border-border text-muted-foreground uppercase">
          <th className="py-1.5 text-left font-medium">Sub-Category</th>
          <th className="py-1.5 text-right font-medium">Revenue</th>
          <th className="py-1.5 text-right font-medium">Margin</th>
          <th className="py-1.5 text-right font-medium">% Orders Discounted</th>
        </tr>
      </thead>
      <tbody>
        {breakdown.map((entry) => (
          <tr key={entry.name} className="border-b border-border last:border-0">
            <td className="py-1.5 text-foreground">{entry.name}</td>
            <td className="py-1.5 text-right tabular-nums text-muted-foreground">
              {formatCompactCurrency(entry.revenue)}
            </td>
            <td
              className={cn('py-1.5 text-right tabular-nums', entry.margin < 0 ? 'text-destructive' : 'text-foreground')}
            >
              {formatPercent(entry.margin)}
            </td>
            <td className="py-1.5 text-right tabular-nums text-muted-foreground">
              {formatPercent(entry.discountDependency)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function RegionalPerformanceModule({ rows }: RegionalPerformanceModuleProps) {
  const regional = useMemo(() => analyzeRegional(rows), [rows])
  const [expandedRegion, setExpandedRegion] = useState<string | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-foreground">Regional Performance</h2>
        <p className="text-sm text-muted-foreground">Which markets require attention?</p>
      </div>
      {regional && regional.regions.length >= 2 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {regional.bestRegion && (
            <KpiCard
              label="Top Region by Revenue"
              value={regional.bestRegion.name}
              sublabel={formatCompactCurrency(regional.bestRegion.value)}
            />
          )}
          {regional.mostProfitableRegion && (
            <KpiCard
              label="Highest Margin"
              value={regional.mostProfitableRegion.name}
              sublabel={`${formatPercent(regional.mostProfitableRegion.value)} margin`}
              tone="positive"
            />
          )}
          {regional.weakestRegion && (
            <KpiCard
              label="Weakest Margin"
              value={regional.weakestRegion.name}
              sublabel={`${formatPercent(regional.weakestRegion.value)} margin`}
              tone="negative"
            />
          )}
          {regional.opportunityRegion && (
            <KpiCard
              label="Growth Opportunity"
              value={regional.opportunityRegion.name}
              sublabel={`${formatPercent(regional.opportunityRegion.value)} margin`}
              tone="highlight"
            />
          )}
        </div>
      )}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Map className="size-4 text-muted-foreground" />
            Region Comparison
          </CardTitle>
          {regional && regional.weakestRegion && (
            <CardDescription>
              {regional.weakestRegion.name} runs the weakest margin at {formatPercent(regional.weakestRegion.value)}.
              Expand a region to see which sub-categories drive its performance.
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          {!regional || regional.regions.length < 2 ? (
            <p className="text-sm text-muted-foreground">
              This dataset has only one region, so a regional comparison isn't available.
            </p>
          ) : (
            <div className="flex flex-col">
              <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr_auto] gap-2 border-b border-border pb-1.5 text-xs font-medium text-muted-foreground uppercase">
                <span>Region</span>
                <span className="text-right">Revenue</span>
                <span className="text-right">Profit</span>
                <span className="text-right">Margin</span>
                <span className="text-right">% Orders Discounted</span>
                <span />
              </div>
              {regional.regions
                .slice()
                .sort((a, b) => b.revenue - a.revenue)
                .map((region) => {
                  const expanded = expandedRegion === region.name
                  return (
                    <div key={region.name} className="border-b border-border last:border-0">
                      <button
                        type="button"
                        onClick={() => setExpandedRegion(expanded ? null : region.name)}
                        aria-expanded={expanded}
                        className="grid w-full grid-cols-[1.2fr_1fr_1fr_1fr_1fr_auto] items-center gap-2 py-2 text-left text-sm hover:bg-muted/50"
                      >
                        <span className="font-medium text-foreground">{region.name}</span>
                        <span className="text-right tabular-nums text-muted-foreground">
                          {formatCompactCurrency(region.revenue)}
                        </span>
                        <span className="text-right tabular-nums text-muted-foreground">
                          {formatCompactCurrency(region.profit)}
                        </span>
                        <span
                          className={cn('text-right tabular-nums', region.margin < 0 ? 'text-destructive' : 'text-foreground')}
                        >
                          {formatPercent(region.margin)}
                        </span>
                        <span className="text-right tabular-nums text-muted-foreground">
                          {formatPercent(region.discountDependency)}
                        </span>
                        <ChevronDown
                          className={cn(
                            'size-3.5 justify-self-end text-muted-foreground transition-transform',
                            expanded && 'rotate-180',
                          )}
                        />
                      </button>
                      {expanded && (
                        <div className="pb-3 pl-1">
                          <RegionDrilldown rows={rows} region={region.name} />
                        </div>
                      )}
                    </div>
                  )
                })}
            </div>
          )}
        </CardContent>
      </Card>
      <ModuleRecommendations rows={rows} businessArea="Regional Performance" />
    </div>
  )
}
