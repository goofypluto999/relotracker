"use client"

import { useMemo } from "react"
import {
  Heart,
  Shield,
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { Task, CostType } from "@/types/database"

const PROVIDER_STATUS_OPTIONS = [
  { value: "considering", label: "Considering" },
  { value: "shortlisted", label: "Shortlisted" },
  { value: "chosen", label: "Chosen" },
  { value: "rejected", label: "Rejected" },
] as const

const TASK_STATUS_OPTIONS = [
  { value: "not_started", label: "Not Started" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Complete" },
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

export default function HealthPage() {
  const { state, seed, wizard, setTaskStatus, setNote } = useStore()

  const providers = seed?.providers ?? []
  const costs = seed?.costs ?? []
  const tasks = seed?.tasks ?? []

  const insuranceProviders = useMemo(
    () => providers.filter((p) => p.category === "insurance"),
    [providers]
  )

  const insuranceCosts = useMemo(
    () => costs.filter((c) => c.category === "insurance"),
    [costs]
  )

  const healthTasks = useMemo(
    () => tasks.filter((t) => t.category === "health"),
    [tasks]
  )

  if (!seed) {
    return (
      <EmptyState
        icon={Heart}
        title="No health data"
        description="Complete the setup wizard to see your health insurance plan."
      />
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Health Insurance</h1>

      {/* -- Coverage Requirements Info Card -------------------------- */}
      <Card className="border-blue-200 dark:border-blue-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="size-4 text-blue-500" />
            Coverage Requirements
          </CardTitle>
          {wizard?.destinationCountry && (
            <CardDescription>
              Requirements for {wizard.destinationCountry}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            Most visa applications require health insurance that covers the full duration
            of your stay. Check your specific visa requirements for minimum coverage amounts,
            co-pay restrictions, and approved provider lists.
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>Insurance must typically be active before your visa appointment</li>
            <li>Some countries require no co-pay policies (e.g., Spain Digital Nomad)</li>
            <li>Coverage minimums vary (e.g., USD 50,000 for Thailand LTR)</li>
            <li>Travel insurance may be needed separately for the initial entry period</li>
          </ul>
        </CardContent>
      </Card>

      {/* -- Provider Cards ------------------------------------------- */}
      {insuranceProviders.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="size-4" />
              Insurance Providers
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {insuranceProviders.map((prov) => {
              const statusKey = `prov-status-${prov.id}`
              const effStatus = state.notes[statusKey] ?? prov.status
              return (
                <ExpandableSection
                  key={prov.id}
                  className="rounded-xl border bg-card"
                  summaryClassName="p-4"
                  contentClassName="px-4 pb-4 pt-0"
                  summary={
                    <div className="flex items-center gap-3 min-w-0 w-full">
                      <div className="flex flex-col gap-1 flex-1 min-w-0">
                        <span className="font-medium truncate text-sm">{prov.name}</span>
                        <div className="flex items-center gap-2">
                          <StatusBadge status={effStatus} />
                          {prov.recommended && (
                            <Badge variant="secondary">Recommended</Badge>
                          )}
                        </div>
                      </div>
                      {prov.price && (
                        <span className="text-sm tabular-nums font-medium shrink-0">
                          {prov.price}
                        </span>
                      )}
                    </div>
                  }
                >
                  {prov.whatTheyDo && (
                    <p className="text-sm text-muted-foreground mb-2">{prov.whatTheyDo}</p>
                  )}
                  <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs text-muted-foreground mb-3">
                    {prov.bestUse && (
                      <>
                        <dt className="font-medium">Best for</dt>
                        <dd>{prov.bestUse}</dd>
                      </>
                    )}
                    {prov.weakness && (
                      <>
                        <dt className="font-medium">Weakness</dt>
                        <dd>{prov.weakness}</dd>
                      </>
                    )}
                    {prov.link && (
                      <>
                        <dt className="font-medium">Website</dt>
                        <dd>
                          <a
                            href={prov.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary underline-offset-2 hover:underline"
                          >
                            {prov.link}
                          </a>
                        </dd>
                      </>
                    )}
                    {prov.notes && (
                      <>
                        <dt className="font-medium">Notes</dt>
                        <dd>{prov.notes}</dd>
                      </>
                    )}
                  </dl>
                  <Separator className="mb-3" />
                  <div className="flex flex-wrap gap-1.5">
                    {PROVIDER_STATUS_OPTIONS.map((opt) => (
                      <Button
                        key={opt.value}
                        size="xs"
                        variant={effStatus === opt.value ? "default" : "outline"}
                        onClick={() => setNote(statusKey, opt.value)}
                      >
                        {opt.label}
                      </Button>
                    ))}
                  </div>
                </ExpandableSection>
              )
            })}
          </CardContent>
        </Card>
      )}

      {/* -- Costs ---------------------------------------------------- */}
      {insuranceCosts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Insurance Costs</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {insuranceCosts.map((cost) => (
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
                </div>
              </ExpandableSection>
            ))}
          </CardContent>
        </Card>
      )}

      {/* -- Health Tasks --------------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>Health Tasks</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {healthTasks.length === 0 ? (
            <p className="text-sm text-muted-foreground">No health-related tasks.</p>
          ) : (
            healthTasks.map((task) => {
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
    </div>
  )
}
