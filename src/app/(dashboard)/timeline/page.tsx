"use client"

import { useMemo } from "react"
import { Calendar, CheckCircle2, Circle, Clock, AlertTriangle } from "lucide-react"
import { useStore } from "@/lib/store"
import { StatusBadge } from "@/components/shared/status-badge"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import type { TimelineMilestone } from "@/types/database"

const RISK_COLORS: Record<string, string> = {
  high: "text-destructive",
  medium: "text-amber-500",
  low: "text-muted-foreground",
}

const RISK_BADGE_VARIANT: Record<string, "destructive" | "outline" | "secondary"> = {
  high: "destructive",
  medium: "outline",
  low: "secondary",
}

function getMilestoneStatus(
  m: TimelineMilestone,
  overrides: Record<string, { completed: boolean; status: string }>
): string {
  return overrides[m.id]?.status ?? m.status
}

export default function TimelinePage() {
  const { state, seed, setTaskStatus } = useStore()

  const milestones = useMemo(() => seed?.timeline ?? [], [seed?.timeline])

  const { completed, inProgress, total, pct } = useMemo(() => {
    const total = milestones.length
    if (total === 0) return { completed: 0, inProgress: 0, total: 0, pct: 0 }

    let completedCount = 0
    let inProgressCount = 0
    for (const m of milestones) {
      const s = getMilestoneStatus(m, state.taskStatus)
      if (s === "completed") completedCount++
      else if (s === "in_progress") inProgressCount++
    }
    const pct = Math.round((completedCount / total) * 100)
    return { completed: completedCount, inProgress: inProgressCount, total, pct }
  }, [milestones, state.taskStatus])

  if (!seed) {
    return (
      <EmptyState
        icon={Calendar}
        title="No timeline data"
        description="Complete the setup wizard to see your relocation timeline."
      />
    )
  }

  if (milestones.length === 0) {
    return (
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <h1 className="text-xl font-bold">Timeline</h1>
        <EmptyState
          icon={Calendar}
          title="No milestones"
          description="No timeline milestones have been generated for your relocation."
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Timeline</h1>

      {/* -- Progress Bar --------------------------------------------- */}
      <Card>
        <CardContent className="pt-4 flex flex-col gap-2">
          <Progress value={pct}>
            <ProgressLabel>Phase Completion</ProgressLabel>
            <ProgressValue>
              {() => `${completed}/${total} milestones (${pct}%)`}
            </ProgressValue>
          </Progress>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span>{completed} completed</span>
            <span>{inProgress} in progress</span>
            <span>{total - completed - inProgress} remaining</span>
          </div>
        </CardContent>
      </Card>

      {/* -- Vertical Timeline --------------------------------------- */}
      <div className="relative flex flex-col gap-0">
        {/* Vertical line */}
        <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-border" />

        {milestones.map((milestone) => {
          const effStatus = getMilestoneStatus(milestone, state.taskStatus)

          const dotColor =
            effStatus === "completed"
              ? "bg-green-500"
              : effStatus === "in_progress"
                ? "bg-blue-500"
                : "bg-muted-foreground/40"

          const monthLabel =
            milestone.monthsBefore > 0
              ? `${milestone.monthsBefore} month${milestone.monthsBefore !== 1 ? "s" : ""} before move`
              : milestone.monthsBefore === 0
                ? "Move month"
                : `${Math.abs(milestone.monthsBefore)} month${Math.abs(milestone.monthsBefore) !== 1 ? "s" : ""} after move`

          return (
            <div key={milestone.id} className="relative flex gap-4 pb-6 last:pb-0">
              {/* Dot */}
              <div className="relative z-10 flex items-start pt-5">
                <div
                  className={cn(
                    "size-[10px] rounded-full ring-2 ring-background shrink-0",
                    dotColor
                  )}
                />
              </div>

              {/* Card */}
              <Card className="flex-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm">
                    {milestone.title}
                  </CardTitle>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline">{milestone.phase}</Badge>
                    <span>{monthLabel}</span>
                    <StatusBadge status={effStatus} />
                    {milestone.riskLevel && (
                      <Badge variant={RISK_BADGE_VARIANT[milestone.riskLevel] ?? "outline"}>
                        <AlertTriangle
                          className={cn(
                            "size-3 mr-0.5",
                            RISK_COLORS[milestone.riskLevel]
                          )}
                        />
                        {milestone.riskLevel} risk
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  {/* Tasks as badges */}
                  {milestone.tasks.length > 0 && (
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-muted-foreground">Tasks</span>
                      <div className="flex flex-wrap gap-1">
                        {milestone.tasks.map((t, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Costs as badges */}
                  {milestone.costs.length > 0 && (
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-muted-foreground">Costs</span>
                      <div className="flex flex-wrap gap-1">
                        {milestone.costs.map((c, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {c}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Notes */}
                  {milestone.notes && (
                    <p className="text-xs text-muted-foreground">{milestone.notes}</p>
                  )}

                  {/* Action buttons */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <Button
                      size="xs"
                      variant={effStatus === "completed" ? "default" : "outline"}
                      onClick={() => setTaskStatus(milestone.id, true, "completed")}
                    >
                      <CheckCircle2 className="size-3" />
                      Mark Complete
                    </Button>
                    <Button
                      size="xs"
                      variant={effStatus === "in_progress" ? "default" : "outline"}
                      onClick={() => setTaskStatus(milestone.id, false, "in_progress")}
                    >
                      <Circle className="size-3" />
                      In Progress
                    </Button>
                    <Button
                      size="xs"
                      variant={effStatus === "not_started" ? "default" : "outline"}
                      onClick={() => setTaskStatus(milestone.id, false, "not_started")}
                    >
                      <Clock className="size-3" />
                      Not Started
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )
        })}
      </div>
    </div>
  )
}
