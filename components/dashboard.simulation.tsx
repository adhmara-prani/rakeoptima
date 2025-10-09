"use client"
import useSWR from "swr"
import { KPICards } from "@/components/kpi-cards"
import { ScenarioSandbox, type ScenarioVars } from "@/components/scenario-sandbox"
import { AlertsPanel } from "@/components/alert-panel"
import { SavedScenarios } from "@/components/saved-scenarios"
import * as React from "react"
import { Button } from "@/components/ui/button"
import { useSearchParams, useRouter } from "next/navigation"
import { Share2, FileDown } from "lucide-react"

const fetcher = async (key: string, body: ScenarioVars & { disruption: boolean }) => {
  const res = await fetch("/api/simulate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error("Simulation failed")
  return (await res.json()) as { costPerTon: number; otdPercent: number; emissionsTons: number }
}

export function DashboardSimulation() {
  const [scenario, setScenario] = React.useState<ScenarioVars & { disruption: boolean }>({
    freightCostPct: 0,
    rakeAvailabilityPct: 100,
    demandSurgePct: 0,
    disruption: false,
  })

  const { data, isLoading, mutate } = useSWR(["simulate", scenario] as const, ([, s]) => fetcher("simulate", s), {
    revalidateOnFocus: false,
  })

  const overrides = data
    ? {
        costPerTon: data.costPerTon,
        otdPercent: data.otdPercent,
        emissionsTons: data.emissionsTons,
      }
    : undefined

  const search = useSearchParams()
  const router = useRouter()
  React.useEffect(() => {
    const sFreight = Number(search.get("freightCostPct"))
    const sAvail = Number(search.get("rakeAvailabilityPct"))
    const sDemand = Number(search.get("demandSurgePct"))
    const hasAny = !Number.isNaN(sFreight) || !Number.isNaN(sAvail) || !Number.isNaN(sDemand)
    if (hasAny) {
      setScenario((prev) => ({
        ...prev,
        freightCostPct: Number.isNaN(sFreight) ? prev.freightCostPct : sFreight,
        rakeAvailabilityPct: Number.isNaN(sAvail) ? prev.rakeAvailabilityPct : sAvail,
        demandSurgePct: Number.isNaN(sDemand) ? prev.demandSurgePct : sDemand,
      }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // run once

  const handleReplan = async () => {
    setScenario((prev) => ({ ...prev, disruption: true }))
    await mutate()
  }

  const exportReport = () => {
    const payload = {
      scenario,
      results: overrides ?? null,
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "rakeoptima-simulation-report.json"
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyShareLink = async () => {
    const params = new URLSearchParams()
    params.set("freightCostPct", String(scenario.freightCostPct))
    params.set("rakeAvailabilityPct", String(scenario.rakeAvailabilityPct))
    params.set("demandSurgePct", String(scenario.demandSurgePct))
    const shareUrl = `${window.location.origin}/dashboard?${params.toString()}`
    await navigator.clipboard.writeText(shareUrl)
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Scenario controls + side panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ScenarioSandbox
            values={scenario}
            onChange={(next) => {
              setScenario({ ...next, disruption: scenario.disruption })
            }}
          />
        </div>
        <div className="lg:col-span-1 space-y-4">
          <AlertsPanel onReplan={handleReplan} />
          <SavedScenarios
            current={{
              freightCostPct: scenario.freightCostPct,
              rakeAvailabilityPct: scenario.rakeAvailabilityPct,
              demandSurgePct: scenario.demandSurgePct,
            }}
            onLoad={(s) => setScenario((prev) => ({ ...prev, ...s }))}
          />
        </div>
      </div>

      {/* KPI visualization reflects simulation instantly */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">Simulated impact on KPIs</div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={exportReport}>
              <FileDown className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button size="sm" onClick={copyShareLink}>
              <Share2 className="h-4 w-4 mr-2" />
              Copy Share Link
            </Button>
          </div>
        </div>
        <KPICards />
        {isLoading ? <div className="text-xs text-muted-foreground">Recalculating scenario…</div> : null}
      </div>
    </div>
  )
}