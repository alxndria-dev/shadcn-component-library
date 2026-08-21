import { ChartStyle } from "component-library"
import type { ChartConfig } from "component-library"

// ChartStyle is a pure <style> injector: given a chart id + config, it emits
// scoped CSS custom properties (--color-<key>) for light/dark, which chart
// series then reference via fill="var(--color-<key>)". It has no visible
// output of its own, so this preview proves the injection by reading the
// resulting variables back out into visible swatches.
const chartId = "chart-style-preview"

const revenueConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  expenses: { label: "Expenses", color: "var(--chart-2)" },
  profit: { label: "Profit", color: "var(--chart-3)" },
} satisfies ChartConfig

export function Default() {
  return (
    <div data-chart={chartId} className="flex w-72 flex-col gap-3">
      <ChartStyle id={chartId} config={revenueConfig} />
      <p className="text-sm text-muted-foreground">
        Injects <code>--color-revenue</code>, <code>--color-expenses</code>,{" "}
        <code>--color-profit</code> scoped to this chart, read back below.
      </p>
      <div className="flex flex-col gap-2">
        {Object.entries(revenueConfig).map(([key, item]) => (
          <div key={key} className="flex items-center gap-2">
            <span
              className="h-3 w-3 shrink-0 rounded-[2px]"
              style={{ backgroundColor: `var(--color-${key})` }}
            />
            <span className="text-sm">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
