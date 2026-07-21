import { useMemo } from 'react'
import { Tags } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ModuleRecommendations } from '@/components/commercial/ModuleRecommendations'
import { analyzePricing } from '@/lib/analysis/pricing'
import { formatPercent } from '@/lib/utils/formatters'
import type { SalesRecord } from '@/types/sales'

interface PricingAnalysisModuleProps {
  rows: SalesRecord[]
}

export function PricingAnalysisModule({ rows }: PricingAnalysisModuleProps) {
  const pricing = useMemo(() => analyzePricing(rows), [rows])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-foreground">Pricing Analysis</h2>
        <p className="text-sm text-muted-foreground">Is discounting protecting or eroding profitability?</p>
      </div>
      {pricing ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Tags className="size-4 text-muted-foreground" />
                Discount Impact
              </CardTitle>
              <CardDescription>
                Full-price orders run a {formatPercent(pricing.fullPriceMargin)} margin versus{' '}
                {formatPercent(pricing.discountedMargin)} once a discount is applied.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground uppercase">
                    <th className="py-1.5 text-left font-medium">Discount Tier</th>
                    <th className="py-1.5 text-right font-medium">Margin</th>
                  </tr>
                </thead>
                <tbody>
                  {pricing.discountTiers.map((tier) => (
                    <tr key={tier.tier} className="border-b border-border last:border-0">
                      <td className="py-1.5 text-foreground">{tier.tier}%</td>
                      <td
                        className={`py-1.5 text-right tabular-nums ${tier.margin < 0 ? 'text-destructive' : 'text-foreground'}`}
                      >
                        {formatPercent(tier.margin)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Category Margins</CardTitle>
              </CardHeader>
              <CardContent>
                <table className="w-full text-sm">
                  <tbody>
                    {pricing.categoryMargins.map((entry) => (
                      <tr key={entry.name} className="border-b border-border last:border-0">
                        <td className="py-1.5 text-foreground">{entry.name}</td>
                        <td
                          className={`py-1.5 text-right tabular-nums ${entry.value < 0 ? 'text-destructive' : 'text-foreground'}`}
                        >
                          {formatPercent(entry.value)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Sub-Category Margins</CardTitle>
              </CardHeader>
              <CardContent className="max-h-72 overflow-y-auto">
                <table className="w-full text-sm">
                  <tbody>
                    {pricing.subCategoryMargins.map((entry) => (
                      <tr key={entry.name} className="border-b border-border last:border-0">
                        <td className="py-1.5 text-foreground">{entry.name}</td>
                        <td
                          className={`py-1.5 text-right tabular-nums ${entry.value < 0 ? 'text-destructive' : 'text-foreground'}`}
                        >
                          {formatPercent(entry.value)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
          {pricing.negativeMarginLines.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-destructive">Negative-Margin Sub-Categories</CardTitle>
                <CardDescription>
                  These lines lose money on every dollar of sales — highest priority for pricing review.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-1.5">
                  {pricing.negativeMarginLines.map((entry) => (
                    <li key={entry.name} className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-medium text-foreground">{entry.name}</span>
                      <span className="tabular-nums text-destructive">{formatPercent(entry.value)}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </>
      ) : (
        <Card>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              This dataset doesn't have both discounted and full-price orders with profit data, so pricing impact
              can't be calculated.
            </p>
          </CardContent>
        </Card>
      )}
      <ModuleRecommendations rows={rows} businessArea="Pricing Analysis" />
    </div>
  )
}
