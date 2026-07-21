import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Activity, AlertTriangle, Check, FileBarChart, LineChart } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { UploadZone } from '@/components/upload/UploadZone'
import { DatasetPicker } from '@/components/upload/DatasetPicker'
import { cn } from '@/lib/utils'

const capabilities = [
  {
    icon: Activity,
    title: 'Business Health',
    description: 'Measure commercial performance across revenue, profitability, pricing discipline, and regional balance.',
  },
  {
    icon: AlertTriangle,
    title: 'Decision Center',
    description: 'Identify the highest-priority business risks and opportunities.',
  },
  {
    icon: LineChart,
    title: 'Commercial Analysis',
    description: 'Explore products, pricing, regions, customer segments, and logistics.',
  },
  {
    icon: FileBarChart,
    title: 'Executive Reports',
    description: 'Generate presentation-ready business reports.',
  },
]

const principles = [
  'Prioritize decisions over dashboards.',
  'Make business insights explainable.',
  'Reduce the time from data to action.',
  'Deliver executive-ready outputs.',
]

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-out motion-reduce:transition-none',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function EmptyState() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="border-b border-border px-6 py-5 sm:px-10">
        <span className="text-lg font-bold tracking-tight text-primary">DecisionHub.</span>
      </header>

      <main className="flex flex-1 flex-col">
        <section className="flex flex-col items-center px-6 pt-20 pb-14 text-center sm:px-10">
          <span className="mb-6 text-5xl font-bold tracking-tight text-primary sm:text-6xl">
            DecisionHub.
          </span>
          <div className="flex flex-col items-center gap-4">
            <span className="text-[11px] font-semibold tracking-widest text-primary uppercase">
              Executive Decision Platform
            </span>
            <h1 className="text-balance font-heading text-2xl font-bold tracking-tight text-foreground sm:whitespace-nowrap sm:text-3xl">
              Turn sales data into executive decisions.
            </h1>
            <p className="max-w-xl text-balance text-sm leading-relaxed text-muted-foreground sm:text-base">
              Analyze commercial performance, identify priorities, and generate executive-ready
              insights from a single sales dataset.
            </p>
          </div>
        </section>

        <section className="border-t border-border bg-primary/5 px-6 py-24 sm:px-10">
          <Reveal className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <Card
                key={title}
                className="group transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              >
                <CardContent className="flex flex-col gap-4 py-2">
                  <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-110">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                  <p className="text-base leading-relaxed text-muted-foreground">{description}</p>
                </CardContent>
              </Card>
            ))}
          </Reveal>
        </section>

        <section className="px-6 py-24 sm:px-10">
          <Reveal className="flex flex-col items-center gap-12">
            <h2 className="mx-auto max-w-3xl text-balance text-center font-heading text-4xl font-semibold tracking-tight text-foreground">
              Built for commercial leaders who need answers—not more dashboards.
            </h2>
            <div className="flex w-full flex-col flex-wrap items-center justify-center gap-x-2 gap-y-6 lg:flex-row">
              {principles.map((principle) => (
                <div
                  key={principle}
                  className="group flex items-center gap-1.5 rounded-lg px-1 py-1 transition-colors duration-200 hover:bg-primary/5"
                >
                  <Check className="size-4 shrink-0 text-success transition-transform duration-200 group-hover:scale-110" />
                  <span className="whitespace-nowrap text-base text-foreground transition-colors duration-200 group-hover:text-primary 2xl:text-lg">
                    {principle}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="border-t border-border px-6 py-24 sm:px-10">
          <Reveal>
            <Card className="mx-auto w-full max-w-4xl transition-shadow duration-200 hover:shadow-lg">
              <CardContent className="flex flex-col gap-10 px-6 py-8 sm:px-12 sm:py-10">
                <div className="flex flex-col gap-3 text-center">
                  <h2 className="text-3xl font-semibold text-foreground">Analyze your sales dataset</h2>
                  <p className="text-lg text-muted-foreground">
                    Upload a CSV file or explore the platform instantly using the demo dataset.
                  </p>
                </div>
                <UploadZone />
                <div className="flex items-center gap-3">
                  <span className="h-px flex-1 bg-border" />
                  <span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                    or
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <DatasetPicker />
              </CardContent>
            </Card>
          </Reveal>
        </section>
      </main>
    </div>
  )
}
