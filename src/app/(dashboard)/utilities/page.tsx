"use client"

import { useMemo } from "react"
import {
  Wifi,
  Phone,
  Zap,
  Droplets,
  CheckCircle2,
  Circle,
  Clock,
  Info,
} from "lucide-react"
import { useStore } from "@/lib/store"
import { StatusBadge } from "@/components/shared/status-badge"
import { ConfidenceBadge } from "@/components/shared/confidence-badge"
import { CostDisplay } from "@/components/shared/cost-display"
import { ExpandableSection } from "@/components/shared/expandable-section"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import type { Task, CostType } from "@/types/database"

const TASK_STATUS_OPTIONS = [
  { value: "not_started", label: "Not Started" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Complete" },
] as const

const SETUP_CHECKLIST = [
  { key: "internet", label: "Internet / Fibre", icon: Wifi },
  { key: "phone", label: "Phone / SIM Card", icon: Phone },
  { key: "electric", label: "Electricity", icon: Zap },
  { key: "water", label: "Water", icon: Droplets },
] as const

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

export default function UtilitiesPage() {
  const { state, seed, setTaskStatus, setNote } = useStore()

  const costs = seed?.costs ?? []
  const tasks = seed?.tasks ?? []

  const utilityCosts = useMemo(
    () => costs.filter((c) => c.category === "utilities"),
    [costs]
  )

  const utilityTasks = useMemo(
    () => tasks.filter((t) => t.category === "utilities"),
    [tasks]
  )

  const utilityNotes = state.notes["utilities-notes"] ?? ""

  if (!seed) {
    return (
      <EmptyState
        icon={Wifi}
        title="No utilities data"
        description="Complete the setup wizard to see your utilities plan."
      />
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Utilities</h1>

      {/* -- Typical Costs Info Card ---------------------------------- */}
      <Card className="border-blue-200 dark:border-blue-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="size-4 text-blue-500" />
            Typical Utility Costs
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            Utility costs vary widely by country, season, and apartment size. These are
            general ranges to help you budget. Verify with your landlord or local
            provider websites for accurate figures.
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>Electricity may be billed bi-monthly in some countries</li>
            <li>Water is often included in rent or building fees</li>
            <li>Internet/fibre contracts may require local ID or bank account</li>
            <li>Pre-paid SIM cards are usually the fastest way to get connected</li>
          </ul>
        </CardContent>
      </Card>

      {/* -- Cost Cards ---------------------------------------------- */}
      {utilityCosts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Estimated Utility Costs</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {utilityCosts.map((cost) => (
              <ExpandableSection
                key={cost.id}
                className="rounded-xl border bg-card"
                summaryClassName="p-4"
                contentClassName="px-4 pb-4 pt-0"
                summary={
                  <div className="flex items-center justify-between gap-3 min-w-0 w-full">
                    <span className="font-medium text-sm truncate">{cost.title}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <CostDisplay
                        low={cost.lowEstimate}
                        realistic={cost.realisticEstimate}
                        high={cost.highEstimate}
                        currency={cost.currency}
                        costType={cost.costType as CostType}
                      />
                      <ConfidenceBadge confidence={cost.confidence} />
                    </div>
                  </div>
                }
              >
                {cost.description && (
                  <p className="text-sm text-muted-foreground mb-2">{cost.description}</p>
                )}
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>
                    Range: {cost.currency} {cost.lowEstimate.toLocaleString()} -{" "}
                    {cost.currency} {cost.highEstimate.toLocaleString()}
                  </p>
                  {cost.notes && <p>{cost.notes}</p>}
                  {cost.assignedTo && <p>Assigned to: {cost.assignedTo}</p>}
                </div>
              </ExpandableSection>
            ))}
          </CardContent>
        </Card>
      )}

      {/* -- Tasks ---------------------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>Utility Tasks</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {utilityTasks.length === 0 ? (
            <p className="text-sm text-muted-foreground">No utility tasks.</p>
          ) : (
            utilityTasks.map((task) => {
              const eff = getTaskEffective(task, state.taskStatus)
              return (
                <ExpandableSection
                  key={task.id}
                  className="rounded-xl border bg-card"
                  summaryClassName="p-4"
                  contentClassName="px-4 pb-4 pt-0"
                  summary={
                    <div className="flex items-center gap-3 min-w-0 w-full">
                      <div className="flex flex-col gap-1 flex-1 min-w-0">
                        <span className="font-medium truncate text-sm">{task.title}</span>
                        <div className="flex items-center gap-2">
                          <StatusBadge status={eff.status} />
                          <span className="text-xs text-muted-foreground capitalize">
                            {task.priority}
                          </span>
                        </div>
                      </div>
                    </div>
                  }
                >
                  {task.description && (
                    <p className="text-sm text-muted-foreground mb-2">{task.description}</p>
                  )}
                  {task.notes && (
                    <p className="text-xs text-muted-foreground mb-3">{task.notes}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {TASK_STATUS_OPTIONS.map((opt) => (
                      <Button
                        key={opt.value}
                        size="xs"
                        variant={eff.status === opt.value ? "default" : "outline"}
                        onClick={() =>
                          setTaskStatus(task.id, opt.value === "completed", opt.value)
                        }
                      >
                        {opt.value === "completed" && <CheckCircle2 className="size-3" />}
                        {opt.value === "in_progress" && <Circle className="size-3" />}
                        {opt.value === "not_started" && <Clock className="size-3" />}
                        {opt.label}
                      </Button>
                    ))}
                  </div>
                </ExpandableSection>
              )
            })
          )}
        </CardContent>
      </Card>

      {/* -- Setup Checklist ----------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>Setup Checklist</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {SETUP_CHECKLIST.map((item) => {
            const checkKey = `util-check-${item.key}`
            const effStatus = state.notes[checkKey] ?? "not_started"
            return (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 rounded-lg border p-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <item.icon className="size-4 shrink-0 text-muted-foreground" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <Button
                    size="xs"
                    variant={effStatus === "not_started" ? "default" : "outline"}
                    onClick={() => setNote(checkKey, "not_started")}
                  >
                    <Clock className="size-3" />
                    Todo
                  </Button>
                  <Button
                    size="xs"
                    variant={effStatus === "in_progress" ? "default" : "outline"}
                    onClick={() => setNote(checkKey, "in_progress")}
                  >
                    <Circle className="size-3" />
                    Doing
                  </Button>
                  <Button
                    size="xs"
                    variant={effStatus === "done" ? "default" : "outline"}
                    onClick={() => setNote(checkKey, "done")}
                  >
                    <CheckCircle2 className="size-3" />
                    Done
                  </Button>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* -- Notes ---------------------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>Notes</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Label htmlFor="utility-notes">General utility notes</Label>
          <Textarea
            id="utility-notes"
            placeholder="Provider names, contract details, account numbers, tips..."
            value={utilityNotes}
            onChange={(e) => setNote("utilities-notes", e.target.value)}
            className="min-h-32"
          />
        </CardContent>
      </Card>
    </div>
  )
}
