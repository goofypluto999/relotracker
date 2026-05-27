"use client"

import { useMemo } from "react"
import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  ClipboardList,
  PiggyBank,
  SearchCheck,
} from "lucide-react"
import { useStore } from "@/lib/store"
import { ProgressRing } from "@/components/shared/progress-ring"
import { StatusBadge } from "@/components/shared/status-badge"
import { ConfidenceBadge } from "@/components/shared/confidence-badge"
import { EmptyState } from "@/components/shared/empty-state"
import { ExpandableSection } from "@/components/shared/expandable-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import type { Task } from "@/types/database"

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

export default function DashboardPage() {
  const { state, seed, setTaskStatus, setSavingsAmount } = useStore()

  const tasks = useMemo(() => seed?.tasks ?? [], [seed?.tasks])
  const savingsTargets = useMemo(() => seed?.savingsTargets ?? [], [seed?.savingsTargets])

  // ----- readiness calculations -----

  const readiness = useMemo(() => {
    const documents = seed?.documents ?? []
    const timeline = seed?.timeline ?? []

    if (tasks.length === 0 && documents.length === 0)
      return { overall: 0, visa: 0, docs: 0, housing: 0, savings: 0, timeline: 0 }

    const taskPct = (cat: string | null) => {
      const filtered = cat ? tasks.filter((t) => t.category === cat) : tasks
      if (filtered.length === 0) return 0
      const done = filtered.filter(
        (t) => getTaskEffective(t, state.taskStatus).completed
      ).length
      return Math.round((done / filtered.length) * 100)
    }

    const docsDone = documents.filter((d) => {
      const eff = state.docStatus[d.id] ?? d.status
      return eff === "received"
    }).length
    const docsPct = documents.length > 0 ? Math.round((docsDone / documents.length) * 100) : 0

    const savPct =
      savingsTargets.length > 0
        ? Math.round(
            savingsTargets.reduce((sum, st) => {
              const current = state.savingsAmounts[st.id] ?? st.currentAmount
              return sum + Math.min(current / (st.targetAmount || 1), 1)
            }, 0) /
              savingsTargets.length *
              100
          )
        : 0

    const tlDone = timeline.filter((m) => {
      const o = state.taskStatus[m.id]
      return (o?.status ?? m.status) === "completed"
    }).length
    const tlPct = timeline.length > 0 ? Math.round((tlDone / timeline.length) * 100) : 0

    const visa = taskPct("visa")
    const housing = taskPct("housing")
    const overall = Math.round((visa + docsPct + housing + savPct + tlPct) / 5)

    return { overall, visa, docs: docsPct, housing, savings: savPct, timeline: tlPct }
  }, [tasks, seed?.documents, savingsTargets, seed?.timeline, state.taskStatus, state.docStatus, state.savingsAmounts])

  // ----- next 5 actions -----

  const nextActions = useMemo(() => {
    const priorityOrder: Record<string, number> = {
      critical: 0,
      high: 1,
      medium: 2,
      low: 3,
    }
    return tasks
      .filter((t) => !getTaskEffective(t, state.taskStatus).completed)
      .sort(
        (a, b) =>
          (priorityOrder[a.priority] ?? 4) - (priorityOrder[b.priority] ?? 4)
      )
      .slice(0, 5)
  }, [tasks, state.taskStatus])

  // ----- open risks -----

  const openRisks = useMemo(
    () => (seed?.risks ?? []).filter((r) => r.status === "open" || r.status === "accepted"),
    [seed?.risks]
  )

  // ----- unverified research -----

  const unverifiedResearch = useMemo(
    () =>
      (seed?.research ?? []).filter(
        (r) =>
          r.confidence !== "verified" || r.needsLiveQuote || r.needsUserInput
      ),
    [seed?.research]
  )

  if (!seed) {
    return (
      <EmptyState
        title="No relocation data yet"
        description="Complete the setup wizard to generate your personalised relocation plan."
      />
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Dashboard</h1>

      {/* ── Readiness Rings ──────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {(
          [
            { label: "Overall", value: readiness.overall },
            { label: "Visa", value: readiness.visa },
            { label: "Documents", value: readiness.docs },
            { label: "Housing", value: readiness.housing },
            { label: "Savings", value: readiness.savings },
            { label: "Timeline", value: readiness.timeline },
          ] as const
        ).map((r) => (
          <Card key={r.label} className="flex items-center justify-center py-5">
            <ProgressRing value={r.value} size={90} strokeWidth={7} label={r.label} />
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* ── Next 5 Actions ────────────────────────────────── */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="size-4" />
              Next 5 Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {nextActions.length === 0 ? (
              <p className="text-sm text-muted-foreground">All tasks completed.</p>
            ) : (
              nextActions.map((task) => {
                const eff = getTaskEffective(task, state.taskStatus)
                return (
                  <ExpandableSection
                    key={task.id}
                    className="rounded-xl border bg-card"
                    summaryClassName="p-4"
                    contentClassName="px-4 pb-4 pt-0"
                    summary={
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="font-medium truncate">{task.title}</span>
                        <div className="flex items-center gap-2">
                          <StatusBadge status={eff.status} />
                          <span className="text-xs text-muted-foreground capitalize">
                            {task.priority}
                          </span>
                        </div>
                      </div>
                    }
                  >
                    {task.description && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {task.description}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant={eff.completed ? "secondary" : "default"}
                        onClick={() => setTaskStatus(task.id, true, "completed")}
                        disabled={eff.completed}
                      >
                        <CheckCircle2 className="size-3.5" />
                        Mark Complete
                      </Button>
                      <Button
                        size="sm"
                        variant={eff.status === "in_progress" ? "secondary" : "outline"}
                        onClick={() => setTaskStatus(task.id, false, "in_progress")}
                        disabled={eff.status === "in_progress"}
                      >
                        <Circle className="size-3.5" />
                        In Progress
                      </Button>
                    </div>
                  </ExpandableSection>
                )
              })
            )}
          </CardContent>
        </Card>

        {/* ── Risk Summary ──────────────────────────────────── */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="size-4" />
              Risk Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {openRisks.length === 0 ? (
              <p className="text-sm text-muted-foreground">No open risks.</p>
            ) : (
              openRisks.map((risk) => (
                <div
                  key={risk.id}
                  className="flex items-start gap-3 rounded-lg border p-3"
                >
                  <AlertTriangle
                    className={
                      risk.likelihood === "high"
                        ? "size-4 shrink-0 text-destructive mt-0.5"
                        : risk.likelihood === "medium"
                          ? "size-4 shrink-0 text-amber-500 mt-0.5"
                          : "size-4 shrink-0 text-muted-foreground mt-0.5"
                    }
                  />
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-sm font-medium">{risk.title}</span>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {risk.mitigation}
                    </p>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={risk.status} />
                      <span className="text-xs text-muted-foreground">
                        Impact: {risk.impact}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* ── Savings Progress ──────────────────────────────── */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PiggyBank className="size-4" />
              Savings Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {savingsTargets.length === 0 ? (
              <p className="text-sm text-muted-foreground">No savings targets.</p>
            ) : (
              savingsTargets.map((st) => {
                const current = state.savingsAmounts[st.id] ?? st.currentAmount
                const pct = st.targetAmount > 0
                  ? Math.min(Math.round((current / st.targetAmount) * 100), 100)
                  : 0

                return (
                  <div key={st.id} className="flex flex-col gap-2">
                    <Progress value={pct}>
                      <ProgressLabel>{st.title}</ProgressLabel>
                      <ProgressValue>
                        {() =>
                          `${st.currency} ${current.toLocaleString()} / ${st.currency} ${st.targetAmount.toLocaleString()}`
                        }
                      </ProgressValue>
                    </Progress>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-muted-foreground whitespace-nowrap">
                        Current amount:
                      </label>
                      <Input
                        type="number"
                        className="h-7 w-32 text-xs"
                        value={current}
                        min={0}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value)
                          if (!isNaN(val)) setSavingsAmount(st.id, val)
                        }}
                      />
                    </div>
                    {st.deadline && (
                      <p className="text-xs text-muted-foreground">
                        Deadline: {st.deadline}
                      </p>
                    )}
                    <Separator />
                  </div>
                )
              })
            )}
          </CardContent>
        </Card>

        {/* ── Figures Needing Review ────────────────────────── */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SearchCheck className="size-4" />
              Figures Needing Review
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {unverifiedResearch.length === 0 ? (
              <p className="text-sm text-muted-foreground">All figures verified.</p>
            ) : (
              unverifiedResearch.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-lg border p-3"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-sm font-medium">{item.title}</span>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {item.figureValue}
                    </span>
                    {item.source && (
                      <span className="text-xs text-muted-foreground">
                        Source: {item.source}
                      </span>
                    )}
                  </div>
                  <ConfidenceBadge confidence={item.confidence} />
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
