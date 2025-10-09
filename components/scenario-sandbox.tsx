"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"

export type ScenarioVars = {
  freightCostPct: number
  rakeAvailabilityPct: number
  demandSurgePct: number
}

export function ScenarioSandbox({
  values,
  onChange,
}: {
  values: ScenarioVars
  onChange: (next: ScenarioVars) => void
}) {
  const update = (patch: Partial<ScenarioVars>) => onChange({ ...values, ...patch })

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-sm md:text-base">Scenario Simulation Sandbox</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Freight Cost +% */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-3">
          <Label htmlFor="freightCostPct" className="text-sm text-muted-foreground">
            Freight cost adjustment (%)
          </Label>
          <div className="md:col-span-2 flex items-center gap-3">
            <Slider
              id="freightCostPct"
              value={[values.freightCostPct]}
              min={-30}
              max={50}
              step={1}
              onValueChange={(v) => update({ freightCostPct: v[0] ?? 0 })}
            />
            <Input
              type="number"
              className="w-24"
              value={values.freightCostPct}
              onChange={(e) => update({ freightCostPct: Number(e.target.value || 0) })}
            />
            <span className="text-sm text-muted-foreground">%</span>
          </div>
        </div>

        {/* Rake Availability % */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-3">
          <Label htmlFor="rakeAvailabilityPct" className="text-sm text-muted-foreground">
            Rake availability (%)
          </Label>
          <div className="md:col-span-2 flex items-center gap-3">
            <Slider
              id="rakeAvailabilityPct"
              value={[values.rakeAvailabilityPct]}
              min={50}
              max={120}
              step={1}
              onValueChange={(v) => update({ rakeAvailabilityPct: v[0] ?? 100 })}
            />
            <Input
              type="number"
              className="w-24"
              value={values.rakeAvailabilityPct}
              onChange={(e) => update({ rakeAvailabilityPct: Number(e.target.value || 0) })}
            />
            <span className="text-sm text-muted-foreground">%</span>
          </div>
        </div>

        {/* Demand Surge % */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-3">
          <Label htmlFor="demandSurgePct" className="text-sm text-muted-foreground">
            Demand surge (%)
          </Label>
          <div className="md:col-span-2 flex items-center gap-3">
            <Slider
              id="demandSurgePct"
              value={[values.demandSurgePct]}
              min={0}
              max={200}
              step={1}
              onValueChange={(v) => update({ demandSurgePct: v[0] ?? 0 })}
            />
            <Input
              type="number"
              className="w-24"
              value={values.demandSurgePct}
              onChange={(e) => update({ demandSurgePct: Number(e.target.value || 0) })}
            />
            <span className="text-sm text-muted-foreground">%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
