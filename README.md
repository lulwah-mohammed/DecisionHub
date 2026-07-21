# DecisionHub

DecisionHub turns a raw sales CSV into an executive-ready commercial analysis: a business health score, prioritized decisions, deep commercial breakdowns, and a downloadable report, generated in seconds by a deterministic rules engine, not a language model.

## Live Demo

https://decisionhub0.vercel.app/

## The problem

Commercial leaders are handed sales exports, not answers. Before anyone can act on a CSV, someone has to open it, build pivot tables, chase down margin trends, and translate the numbers into a recommendation. That process is slow, inconsistent between analysts, and easy to get wrong under time pressure.

## Why DecisionHub exists

DecisionHub replaces that manual step with a fixed, transparent pipeline. Every score, alert, and recommendation is computed by a pure, auditable function of the dataset, the same input always produces the same output, and every recommendation can be expanded to show the exact numbers behind it. There is no model in the loop to second-guess, and no dashboard to interpret on your own; the platform states the finding and the action it implies.

## Core capabilities

- **Business Health**: a 0–100 score built from four independently visible dimensions (Revenue Health, Profitability, Commercial Discipline, Regional Balance), with a plain-language status.
- **Decision Center**: the day's business alerts alongside the top prioritized decisions, each with a business area, expected outcome, and an expandable breakdown of the numbers behind it.
- **Commercial Analysis**: four focused modules, Product Portfolio (a BCG-style quadrant matrix), Pricing Analysis (discount-tier and margin breakdowns), Regional Performance (with drill-down into sub-category detail per region), and Segment & Logistics.
- **Executive Reports**: a one-click, paginated PDF export of the full analysis, built from the same components rendered on screen.
- **Graceful degradation**: when a dataset is missing optional columns (no Profit, a single region, no discounted rows), the affected feature is hidden or falls back to a simpler view instead of showing broken or fabricated numbers.

## Architecture

DecisionHub is a client-only single-page app; there is no backend. A CSV is parsed and normalized in the browser, held in a single Zustand store, and read directly by a layered analysis engine:

```
groupBy.ts            → generic aggregation primitives (sum, group, margin, rank)
kpis.ts / aggregations.ts → first-generation KPI and chart-data consumers
insights.ts / recommendations.ts → rule engines (business alerts, prioritized decisions)
health.ts / portfolio.ts / pricing.ts / regional.ts / segmentLogistics.ts → page-level analysis modules
```

Every layer builds on the one below it; nothing recomputes a grouping or a margin calculation that a lower layer already provides. UI components are thin: they call an analysis function, memoize the result against the loaded rows, and render.

## Technology stack

- **React 19** + **TypeScript** (strict mode) on **Vite**
- **Tailwind CSS v4** with **shadcn/ui** components
- **Recharts** for charts
- **PapaParse** for CSV parsing
- **Zustand** for state
- **jsPDF** + **html2canvas-pro** for report export

## Project structure

```
src/
  components/
    charts/      Recharts visualizations, each wrapped in a shared ChartCard
    commercial/  The four Commercial Analysis modules and their shared recommendation block
    kpi/         KPI card and grid layout
    layout/      App shell: sidebar, top bar, page composition
    overview/    Business Health card and Decision Center
    reports/     Report document, PDF export, and the Reports page
    states/      Empty, loading, and error screens
    summary/     Executive brief and recommendation card
    upload/      File upload and demo dataset picker
    ui/          shadcn/ui primitives
  lib/
    analysis/    Every analysis function: aggregation, health, portfolio, pricing, regional, insights, recommendations
    csv/         Parsing, schema, and column-mapping logic
    utils/       Formatters and shared helpers
  store/         Zustand dataset store
  types/         Shared TypeScript types
public/
  sample-data/   Bundled demo CSV
```

## How it works

1. Upload a CSV, or load the bundled demo dataset.
2. The parser normalizes column names (case, spacing, common aliases) and maps them to a fixed set of recognized fields. A Sales/Revenue column is the only hard requirement, and if it's absent, Sales is calculated instead from a unit price column times quantity. Every other field, including Profit, Region, Category, Discount, Order Date, and Product, is optional; features that depend on a missing field degrade gracefully rather than showing broken output. Unrecognized columns are ignored.
3. The Overview page renders the Business Health score, Decision Center, and the core KPI and chart brief.
4. The Commercial Analysis page lets you go deeper into products, pricing, regions, and logistics.
5. The Reports page assembles everything into one document and exports it as a PDF, with page breaks placed so no card, chart, or table is ever cut in half.

### Recognized CSV columns

| Field | Required | Recognized column names |
|---|---|---|
| Sales | Yes* | `sales`, `revenue`, `amount` |
| Profit | No | `profit` |
| Quantity | No | `quantity`, `qty`, `units`, `units sold` |
| Unit Price | No | `unit price`, `price unit`, `price` |
| Discount | No | `discount` |
| Region | No | `region` |
| Category | No | `category` |
| Sub-Category | No | `sub-category`, `subcategory` |
| Segment | No | `segment`, `customer segment` |
| Ship Mode | No | `ship mode`, `shipping mode` |
| Country / City / State / Postal Code | No | `country`, `city`, `state`, `postal code` / `zip` |
| Product | No | `product`, `product name`, `item`, `sku` |
| Order Date | No | `order date`, `date` |

\* If there's no Sales/Revenue column, it's calculated from Unit Price × Quantity when both are present. Column matching is case-insensitive and ignores underscores/hyphens, so `Sub_Category` and `sub-category` both resolve correctly. Everything else in the file is ignored.


## Installation

```
npm install
```

## Running locally

```
npm run dev
```

Open the printed local URL 

## Building

```
npm run build     # type-check and build for production
npm run preview   # serve the production build locally
npm run lint      # run oxlint
```

## Future improvements

- Configurable column mapping for datasets that use a materially different schema
- Saved/comparable analyses across multiple uploaded periods
- A dark mode toggle (the color tokens already exist in `src/index.css`, but nothing in the UI switches them on)

## Project Evolution

DecisionHub is the evolution of my earlier **Executive Sales Brief** project.

The original project focused on executive sales reporting by transforming sales datasets into executive summaries, KPIs, visual dashboards, and business recommendations.

That analytics engine now serves as the **Performance Brief** module within DecisionHub, while the platform has expanded into a complete Commercial Decision Intelligence solution featuring Business Health scoring, the Decision Center, Commercial Analysis modules, explainable recommendations, flexible CSV ingestion, graceful degradation, and executive-ready PDF reporting.

## License

MIT
