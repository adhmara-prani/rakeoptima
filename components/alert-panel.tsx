"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, RefreshCw } from "lucide-react"

export function AlertsPanel({ onReplan }: { onReplan: () => void }) {
  const alerts = [
    {
      id: "rk-2402",
      title: "Rake RK-2402 delayed due to maintenance",
      severity: "High",
      time: "5 mins ago",
      detail: "Expected delay: 3h. Alternative rake allocation recommended.",
    },
  ] as const

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm md:text-base">Disruption Alerts</CardTitle>
        <Badge variant="secondary" className="text-xs">
          {alerts.length} active
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((a) => (
          <div
            key={a.id}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 border border-border/50 rounded-md p-3"
          >
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-foreground">{a.title}</div>
                <div className="text-xs text-muted-foreground">{a.detail}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  <span className="font-medium">{a.severity}</span> • {a.time}
                </div>
              </div>
            </div>
            <Button size="sm" onClick={onReplan} className="md:self-end">
              <RefreshCw className="h-4 w-4 mr-2" />
              Re-plan
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}