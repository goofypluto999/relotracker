"use client"

import { useMemo } from "react"
import {
  Truck,
  Plane,
  Package,
  ShoppingBag,
  CheckCircle2,
  Circle,
  Clock,
} from "lucide-react"
import { useStore } from "@/lib/store"
import { StatusBadge } from "@/components/shared/status-badge"
import { ConfidenceBadge } from "@/components/shared/confidence-badge"
import { CostDisplay } from "@/components/shared/cost-display"
import { ExpandableSection } from "@/components/shared/expandable-section"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import type { Task, CostType } from "@/types/database"

const SHIPPING_CATEGORIES = ["shipping", "travel"]

const TASK_STATUS_OPTIONS = [
  { value: "not_started", label: "Not Started" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Complete" },
  { value: "deferred", label: "Deferred" },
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

export default function ShippingPage() {
  const { state, seed, setTaskStatus, setNote } = useStore()

  const tasks = seed?.tasks ?? []
  const costs = seed?.costs ?? []

  const shippingTasks = useMemo(
    () => tasks.filter((t) => SHIPPING_CATEGORIES.includes(t.category)),
    [tasks]
  )

  const shippingCosts = useMemo(
    () => costs.filter((c) => SHIPPING_CATEGORIES.includes(c.category)),
    [costs]
  )

  const flightNotes = state.notes["shipping-flight-planning"] ?? ""
  const bringNotes = state.notes["shipping-what-to-bring"] ?? ""
  const buyNotes = state.notes["shipping-what-to-buy"] ?? ""

  if (!seed) {
    return (
      <EmptyState
        icon={Truck}
        title="No shipping data"
        description="Complete the setup wizard to see your shipping and travel plan."
      />
    )
  }

  const hasContent = shippingTasks.length > 0 || shippingCosts.length > 0

  if (!hasContent) {
    return (
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <h1 className="text-xl font-bold">Shipping & Travel</h1>
        <EmptyState
          icon={Truck}
          title="No shipping or travel tasks"
          description="No tasks or costs are assigned to shipping/travel categories."
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Shipping & Travel</h1>

      {/* -- Tasks ---------------------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="size-4" />
            Tasks
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {shippingTasks.length === 0 ? (
            <p className="text-sm text-muted-foreground">No shipping/travel tasks.</p>
          ) : (
            shippingTasks.map((task) => {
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
                          <Badge variant="outline">{task.category}</Badge>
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

      {/* -- Costs ---------------------------------------------------- */}
      {shippingCosts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="size-4" />
              Estimated Costs
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {shippingCosts.map((cost) => (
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

      {/* -- What to Bring vs Buy ------------------------------------ */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="size-4" />
              What to Bring
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="List items you plan to ship or carry with you..."
              value={bringNotes}
              onChange={(e) => setNote("shipping-what-to-bring", e.target.value)}
              className="min-h-32"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="size-4" />
              What to Buy There
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="List items cheaper or easier to buy at your destination..."
              value={buyNotes}
              onChange={(e) => setNote("shipping-what-to-buy", e.target.value)}
              className="min-h-32"
            />
          </CardContent>
        </Card>
      </div>

      {/* -- Flight Planning ------------------------------------------ */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plane className="size-4" />
            Flight Planning
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Label htmlFor="flight-notes">Notes</Label>
          <Textarea
            id="flight-notes"
            placeholder="Airlines, routes, dates, booking references, luggage limits..."
            value={flightNotes}
            onChange={(e) => setNote("shipping-flight-planning", e.target.value)}
            className="min-h-32"
          />
        </CardContent>
      </Card>
    </div>
  )
}
