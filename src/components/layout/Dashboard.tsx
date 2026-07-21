import { useMemo } from 'react'
import { ExecutiveBrief } from '@/components/summary/ExecutiveBrief'
import { RecommendationsList } from '@/components/summary/RecommendationsList'
import { KpiGrid } from '@/components/kpi/KpiGrid'
import { RevenueByMonthChart } from '@/components/charts/RevenueByMonthChart'
import { RevenueByRegionChart } from '@/components/charts/RevenueByRegionChart'
import { ProfitByCategoryChart } from '@/components/charts/ProfitByCategoryChart'
import { TopProductsChart } from '@/components/charts/TopProductsChart'
import { MonthlyProfitTrendChart } from '@/components/charts/MonthlyProfitTrendChart'
import { calculateKpis } from '@/lib/analysis/kpis'
import { profitByCategory, revenueByRegion, topProductsByProfit } from '@/lib/analysis/aggregations'
import type { SalesRecord } from '@/types/sales'

interface DashboardProps {
  rows: SalesRecord[]
}

export function Dashboard({ rows }: DashboardProps) {
  const kpis = useMemo(() => calculateKpis(rows), [rows])
  const regionData = useMemo(() => revenueByRegion(rows), [rows])
  const categoryData = useMemo(() => profitByCategory(rows), [rows])
  const productData = useMemo(() => topProductsByProfit(rows, 10), [rows])

  return (
    <div className="flex flex-col gap-8">
      <ExecutiveBrief rows={rows} />
      <RecommendationsList rows={rows} />
      <KpiGrid kpis={kpis} />
      <div className="flex flex-col gap-2.5">
        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Performance Trends
        </span>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <RevenueByMonthChart data={kpis.monthlyRevenue} />
          <RevenueByRegionChart data={regionData} />
          <ProfitByCategoryChart data={categoryData} />
          <TopProductsChart data={productData} />
          <MonthlyProfitTrendChart data={kpis.monthlyProfit} hasProfitData={kpis.hasProfitData} />
        </div>
      </div>
    </div>
  )
}
