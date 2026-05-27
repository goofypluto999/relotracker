"use client"

import { useMemo } from "react"
import {
  Briefcase,
  Calculator,
  CheckCircle2,
  Circle,
  FileSearch,
  StickyNote,
} from "lucide-react"
import { useStore } from "@/lib/store"
import { StatusBadge } from "@/components/shared/status-badge"
import { ConfidenceBadge } from "@/components/shared/confidence-badge"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import type { Task } from "@/types/database"

const TAX_NOTE_KEY = "income-tax-notes"

function getTaskEffective(
  task: Task,
  overrides: Record<string, { completed: boolean; status: string }>
) {
  const o = overrides[task.id]
  return {
    completed: o?.completed ?? task.completed,
    status: o?.status ?? task.status,
  }
}

export default function IncomeTaxPage() {
  const { state, seed, wizard, setTaskStatus, setNote } = useStore()

  const tasks = seed?.tasks ?? []
  const research = seed?.research ?? []

  const taxTasks = useMemo(
    () => tasks.filter((t) => t.category === "tax" || t.category === "finance"),
    [tasks]
  )

  const taxResearch = useMemo(
    () => research.filter((r) => r.section === "tax" || r.section === "income"),
    [research]
  )

  const noteValue = state.notes[TAX_NOTE_KEY] ?? ""

  if (!seed || !wizard) {
    return (
      <EmptyState
        title="No income & tax data"
        description="Complete the setup wizard to see your income and tax information."
      />
    )
  }

  const employmentLabel = wizard.employmentType.replace(/_/g, " ")

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Income & Tax</h1>

      {/* ── Info Cards ───────────────────────────────────────── */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="size-4" />
              Employment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-muted-foreground">Type</dt>
              <dd>
                <Badge variant="outline" className="capitalize">
                  {employmentLabel}
                </Badge>
              </dd>
              <dt className="text-muted-foreground">Moving with</dt>
              <dd className="capitalize">{wizard.movingWith}</dd>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="size-4" />
              Estimated Income
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">
              {wizard.incomeCurrency} {wizard.estimatedMonthlyIncome.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground mt-1">per month</p>
            <p className="text-sm text-muted-foreground mt-2">
              Annual: {wizard.incomeCurrency}{" "}
              {(wizard.estimatedMonthlyIncome * 12).toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSearch className="size-4" />
              Tax Regime
            </CardTitle>
            <CardDescription>
              Research your destination&apos;s tax rules
            </CardDescription>
          </CardHeader>
          <CardContent>
            {taxResearch.length > 0 ? (
              <div className="flex flex-col gap-2">
                {taxResearch.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-sm font-medium">{item.title}</span>
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {item.figureValue}
                      </span>
                    </div>
                    <ConfidenceBadge confidence={item.confidence} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No tax research items yet. Check the Research page to add relevant figures.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* ── Tax Tasks ────────────────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle>Tax & Income Tasks</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {taxTasks.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No tax-related tasks found.
            </p>
          ) : (
            taxTasks.map((task) => {
              const eff = getTaskEffective(task, state.taskStatus)
              return (
                <div
                  key={task.id}
                  className="flex items-center justify-between gap-3 rounded-lg border p-3"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-sm font-medium">{task.title}</span>
                    {task.description && (
                      <span className="text-xs text-muted-foreground line-clamp-1">
                        {task.description}
                      </span>
                    )}
                    <div className="flex items-center gap-2 mt-0.5">
                      <StatusBadge status={eff.status} />
                      <span className="text-xs text-muted-foreground capitalize">
                        {task.priority}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <Button
                      size="xs"
                      variant={eff.completed ? "secondary" : "default"}
                      onClick={() => setTaskStatus(task.id, true, "completed")}
                      disabled={eff.completed}
                    >
                      <CheckCircle2 className="size-3" />
                      Done
                    </Button>
                    <Button
                      size="xs"
                      variant={eff.status === "in_progress" ? "secondary" : "outline"}
                      onClick={() => setTaskStatus(task.id, false, "in_progress")}
                      disabled={eff.status === "in_progress"}
                    >
                      <Circle className="size-3" />
                      WIP
                    </Button>
                  </div>
                </div>
              )
            })
          )}
        </CardContent>
      </Card>

      {/* ── Research Items ────────────────────────────────────── */}
      {taxResearch.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Tax Research</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {taxResearch.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-lg border p-3"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="text-sm font-medium">{item.title}</span>
                  <span className="text-sm tabular-nums">{item.figureValue}</span>
                  {item.source && (
                    <span className="text-xs text-muted-foreground">
                      Source: {item.source}
                    </span>
                  )}
                  {item.notes && (
                    <span className="text-xs text-muted-foreground">{item.notes}</span>
                  )}
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <ConfidenceBadge confidence={item.confidence} />
                  {item.needsLiveQuote && (
                    <Badge variant="destructive">Needs Quote</Badge>
                  )}
                  {item.needsUserInput && (
                    <Badge variant="destructive">Needs Input</Badge>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* ── Notes ────────────────────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <StickyNote className="size-4" />
            Tax Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Add notes about your tax situation, deadlines, or questions..."
            value={noteValue}
            onChange={(e) => setNote(TAX_NOTE_KEY, e.target.value)}
            className="min-h-24"
          />
        </CardContent>
      </Card>
    </div>
  )
}
