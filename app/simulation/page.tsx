"use client"

import * as React from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { AlertsPanel } from "@/components/alert-panel"
import { SavedScenarios } from "@/components/saved-scenarios"
import { Button } from "@/components/ui/button"
import { Share2, FileDown, TrendingUp, Clock, DollarSign, Leaf } from "lucide-react"
import ScenarioOverview from "@/components/simulations/scenario-overview"
import { ScenarioSandbox, type ScenarioVars } from "@/components/scenario-sandbox"
import { ImpactBreakdown } from "@/components/simulations/impact-breakdown"
import type { KPI } from "@/components/simulations/impact-breakdown" // import the type

export default function SimulationPage() {
  // --- Scenario state ---
  const [scenario, setScenario] = React.useState<ScenarioVars & { disruption: boolean }>({
    freightCostPct: 0,
    rakeAvailabilityPct: 100,
    demandSurgePct: 0,
    disruption: false,
  })

  // --- Simulation results ---
  const [results, setResults] = React.useState({
    costPerTon: 100,
    otdPercent: 90,
    emissionsTons: 50,
  })

  const [isLoading, setIsLoading] = React.useState(false)

  // --- Local mock simulation logic ---
  const runSimulation = React.useCallback(
    (s: ScenarioVars & { disruption: boolean }) => {
      setIsLoading(true)
      setTimeout(() => {
        const disruptionFactor = s.disruption ? 1.2 : 1 // 20% impact if disruption
        setResults({
          costPerTon: 100 + s.freightCostPct * disruptionFactor,
          otdPercent: Math.max(0, 95 - s.demandSurgePct * disruptionFactor),
          emissionsTons: 50 + ((100 - s.rakeAvailabilityPct) / 2) * disruptionFactor,
        })
        setIsLoading(false)
      }, 300)
    },
    []
  )

  // Automatically run when scenario changes
  React.useEffect(() => {
    runSimulation(scenario)
  }, [scenario, runSimulation])

  // --- Handlers ---
  const handleReplan = () => {
    setScenario((prev) => ({ ...prev, disruption: true }))
  }

  const exportReport = () => {
    const payload = {
      scenario,
      results,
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
    try {
      const params = new URLSearchParams()
      params.set("freightCostPct", String(scenario.freightCostPct))
      params.set("rakeAvailabilityPct", String(scenario.rakeAvailabilityPct))
      params.set("demandSurgePct", String(scenario.demandSurgePct))
      await navigator.clipboard.writeText(`${window.location.origin}/simulation?${params.toString()}`)
      alert("Share link copied!")
    } catch {
      alert("Failed to copy link")
    }
  }

  // --- Prepare KPI cards dynamically from results ---
  const kpiData: KPI[] = [
    {
      title: "Rake Utilization Rate",
      value: scenario.rakeAvailabilityPct,
      icon: TrendingUp,
      color: "rgb(34,197,94)",
      trend: "up",
      data: [100, 95, 92, scenario.rakeAvailabilityPct],
      betterIfLower: false,
    },
    {
      title: "On-Time Dispatch %",
      value: results.otdPercent,
      icon: Clock,
      color: "rgb(59,130,246)",
      trend: "up",
      data: [95, 93, 91, results.otdPercent],
      betterIfLower: false,
    },
    {
      title: "Avg. Freight Cost / Ton",
      value: results.costPerTon,
      icon: DollarSign,
      color: "rgb(249,115,22)",
      trend: "down",
      data: [110, 105, 102, results.costPerTon],
      betterIfLower: true,
    },
    {
      title: "Total CO₂ Emissions",
      value: results.emissionsTons,
      icon: Leaf,
      color: "rgb(34,197,94)",
      trend: "down",
      data: [60, 58, 55, results.emissionsTons],
      betterIfLower: true,
    },
  ]

  // --- JSX ---
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
        {/* --- Page Title & Description --- */}
        <div className="space-y-1 md:space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Scenario Simulation & Disruption Lab
          </h1>
          <p className="text-sm md:text-base text-muted-foreground">
            Modify key variables, manage disruptions, and instantly visualize the impact across cost,
            OTD, and emissions — all simulated directly in your browser.
          </p>
        </div>

        {/* --- Scenario Controls + Alerts + Saved --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <ScenarioSandbox
              values={scenario}
              onChange={(next) => setScenario({ ...scenario, ...next })}
            />
          </div>
          <div className="lg:col-span-1 space-y-4">
            <AlertsPanel onReplan={handleReplan} />
            <SavedScenarios
              current={scenario}
              onLoad={(s) => setScenario((prev) => ({ ...prev, ...s }))}
            />
          </div>
        </div>

        {/* --- Scenario Overview --- */}
        <ScenarioOverview inputs={scenario} onApplyPreset={(next) => setScenario(next)} />

        {/* --- KPI Visualization + Export/Share --- */}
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
          {isLoading && <div className="text-xs text-muted-foreground">Recalculating scenario…</div>}
        </div>

        {/* --- Impact Breakdown --- */}
        <ImpactBreakdown kpis={kpiData} />
      </main>
    </div>
  )
}
