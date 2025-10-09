"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Inputs = {
  freightCostPct: number
  rakeAvailabilityPct: number
  demandSurgePct: number
  disruption: boolean
}

type SimResult = {
  cost?: number
  otd?: number
  emissions?: number
  deltas?: {
    costPct?: number
    otdPct?: number
    emissionsPct?: number
  }
}

function Metric({
  label,
  valuePct,
  fallback,
  goodIsUp = false,
}: {
  label: string
  valuePct?: number
  fallback?: string
  goodIsUp?: boolean
}) {
  const v = typeof valuePct === "number" ? valuePct : undefined
  const trendUp = v !== undefined ? v >= 0 : false
  const tone = v === undefined ? "muted" : trendUp === goodIsUp ? "good" : "bad"

  return (
    <div className="flex flex-col gap-2">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="flex items-baseline gap-2">
        <div
          className={cn(
            "text-xl font-semibold",
            tone === "good" && "text-emerald-600",
            tone === "bad" && "text-red-600",
            tone === "muted" && "text-muted-foreground",
          )}
        >
          {v === undefined ? (fallback ?? "—") : `${v > 0 ? "+" : ""}${v.toFixed(1)}%`}
        </div>
        {v !== undefined && <span className="text-xs text-muted-foreground">{"Δ vs baseline"}</span>}
      </div>
      <div className="h-2 w-full rounded bg-muted">
        <div
          className={cn(
            "h-2 rounded",
            tone === "good" && "bg-emerald-500",
            tone === "bad" && "bg-red-500",
            tone === "muted" && "bg-muted-foreground/30",
          )}
          style={{
            width: v === undefined ? "15%" : `${Math.min(100, Math.abs(v))}%`,
          }}
        />
      </div>
    </div>
  )
}

function ScenarioOverview({
  inputs,
  onApplyPreset,
}: {
  inputs: Inputs
  onApplyPreset?: (next: Inputs) => void
}) {
  // --- Dummy simulation logic ---
  const costDelta = -inputs.freightCostPct + (inputs.disruption ? 10 : 0)
  const otdDelta = -inputs.demandSurgePct + (inputs.rakeAvailabilityPct - 100) / 2
  const emissionsDelta = (100 - inputs.rakeAvailabilityPct) / 2 + (inputs.disruption ? 5 : 0)

  return (
    <Card className="p-4 md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-pretty">Scenario Overview</h2>
          <p className="text-sm text-muted-foreground">
            A quick summary based on your current inputs. Adjust the sliders or apply a preset to explore what-if
            outcomes.
          </p>
        </div>
        <div className="flex gap-2">
          {onApplyPreset && (
            <Button
              size="sm"
              onClick={() =>
                onApplyPreset({
                  ...inputs,
                  demandSurgePct: 20,
                  freightCostPct: 8,
                  rakeAvailabilityPct: -10,
                  disruption: true,
                })
              }
            >
              Apply Disruption Preset
            </Button>
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Metric
          label="Freight Cost Impact"
          valuePct={costDelta}
          fallback="—"
          goodIsUp={false}
        />
        <Metric
          label="On-Time Delivery (OTD)"
          valuePct={otdDelta}
          fallback="—"
          goodIsUp={true}
        />
        <Metric
          label="Emissions Impact"
          valuePct={emissionsDelta}
          fallback="—"
          goodIsUp={false}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
        <span className="text-muted-foreground">Inputs:</span>
        <span className="rounded-md bg-muted px-2 py-1">Freight Cost: {inputs.freightCostPct}%</span>
        <span className="rounded-md bg-muted px-2 py-1">Rake Availability: {inputs.rakeAvailabilityPct}%</span>
        <span className="rounded-md bg-muted px-2 py-1">Demand Surge: {inputs.demandSurgePct}%</span>
        {inputs.disruption && (
          <span className="rounded-md bg-destructive/10 text-destructive px-2 py-1">Disruption: Active</span>
        )}
      </div>
    </Card>
  )
}

export default ScenarioOverview
