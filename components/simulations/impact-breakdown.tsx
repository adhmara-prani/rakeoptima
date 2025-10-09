// impact-breakdown.tsx
"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkline } from "../sparkline"

export interface KPI {  // <-- add 'export' here
  title: string
  value: number
  icon: React.ComponentType<{ className?: string }>
  color: string
  trend?: "up" | "down"
  data?: number[]
  betterIfLower?: boolean
}

interface ImpactBreakdownProps {
  kpis: KPI[]
}

export function ImpactBreakdown({ kpis }: ImpactBreakdownProps) {
  const deltaPct = (curr: number, prev: number) =>
    prev === 0 ? 0 : ((curr - prev) / prev) * 100

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi) => {
        const changeValue = kpi.data ? deltaPct(kpi.value, kpi.data[0]) : 0
        const positiveIsGood =
          kpi.betterIfLower === undefined
            ? kpi.trend === "up"
            : kpi.betterIfLower
            ? changeValue < 0
            : changeValue > 0
        const barPct = Math.min(100, Math.abs(changeValue))

        const Icon = kpi.icon

        return (
          <Card key={kpi.title} className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex justify-between items-center pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                {kpi.title}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between items-baseline gap-2">
                <div className="text-xl sm:text-2xl font-bold text-foreground">
                  {kpi.value.toLocaleString()}
                </div>
                {kpi.trend && (
                  <div
                    className={`text-xs sm:text-sm font-medium ${
                      positiveIsGood ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {changeValue >= 0 ? "+" : ""}
                    {changeValue.toFixed(1)}%
                  </div>
                )}
              </div>
              {kpi.data && <Sparkline data={kpi.data} color={kpi.color} />}
              <div className="h-2 w-full rounded bg-muted overflow-hidden mt-2">
                <div
                  className={`h-full ${positiveIsGood ? "bg-green-500" : "bg-red-500"}`}
                  style={{ width: `${barPct}%` }}
                />
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
