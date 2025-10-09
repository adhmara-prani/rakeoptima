"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Upload, Download, FolderOpen } from "lucide-react"
import type { ScenarioVars } from "@/components/scenario-sandbox"

type SavedItem = {
  id: string
  name: string
  createdAt: number
  values: ScenarioVars
}

const STORAGE_KEY = "rakeoptima.scenarios"

function readAll(): SavedItem[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as SavedItem[]) : []
  } catch {
    return []
  }
}

function writeAll(items: SavedItem[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export function SavedScenarios({
  current,
  onLoad,
}: {
  current: ScenarioVars
  onLoad: (s: ScenarioVars) => void
}) {
  const [items, setItems] = React.useState<SavedItem[]>([])
  const [name, setName] = React.useState("My Scenario")

  React.useEffect(() => {
    setItems(readAll())
  }, [])

  const save = () => {
    const next: SavedItem = {
      id: crypto.randomUUID(),
      name: name.trim() || "Untitled Scenario",
      createdAt: Date.now(),
      values: current,
    }
    const updated = [next, ...items].slice(0, 20)
    setItems(updated)
    writeAll(updated)
  }

  const remove = (id: string) => {
    const updated = items.filter((i) => i.id !== id)
    setItems(updated)
    writeAll(updated)
  }

  const exportItem = (item: SavedItem) => {
    const blob = new Blob([JSON.stringify(item, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${item.name.replace(/\s+/g, "-").toLowerCase()}-scenario.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-sm md:text-base">Saved Scenarios</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2">
          <Input placeholder="Scenario name" value={name} onChange={(e) => setName(e.target.value)} />
          <Button size="sm" onClick={save}>
            <Upload className="h-4 w-4 mr-2" />
            Save
          </Button>
        </div>

        <div className="space-y-2">
          {items.length === 0 ? (
            <div className="rounded-md border border-dashed border-border/60 p-3 text-xs leading-relaxed">
              <div className="font-medium text-foreground">No saved scenarios yet</div>
              <div className="text-muted-foreground">
                Use the Save button above to capture your current inputs. You can load, export, and manage them here.
              </div>
            </div>
          ) : (
            items.map((it) => (
              <div
                key={it.id}
                className="flex items-center justify-between gap-2 border border-border/50 rounded-md p-2"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-foreground truncate">{it.name}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {new Date(it.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button size="icon" variant="ghost" aria-label="Load" onClick={() => onLoad(it.values)}>
                    <FolderOpen className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" aria-label="Export" onClick={() => exportItem(it)}>
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" aria-label="Delete" onClick={() => remove(it.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
