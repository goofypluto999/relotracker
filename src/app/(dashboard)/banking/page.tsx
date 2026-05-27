"use client"

import { useMemo } from "react"
import {
  CheckCircle2,
  Circle,
  CreditCard,
  ExternalLink,
  Info,
  Landmark,
  StickyNote,
} from "lucide-react"
import { useStore } from "@/lib/store"
import { StatusBadge } from "@/components/shared/status-badge"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import type { Task } from "@/types/database"

const BANKING_NOTE_KEY = "banking-notes"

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

export default function BankingPage() {
  const { state, seed, wizard, setTaskStatus, setNote } = useStore()

  const tasks = seed?.tasks ?? []
  const providers = seed?.providers ?? []

  const bankingTasks = useMemo(
    () => tasks.filter((t) => t.category === "banking"),
    [tasks]
  )

  const bankingProviders = useMemo(
    () => providers.filter((p) => p.category === "banking"),
    [providers]
  )

  const noteValue = state.notes[BANKING_NOTE_KEY] ?? ""

  if (!seed || !wizard) {
    return (
      <EmptyState
        title="No banking data"
        description="Complete the setup wizard to see your banking tasks and providers."
      />
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Banking</h1>

      {/* ── Tax ID Info ──────────────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="size-4" />
            Tax ID & Local Banking
          </CardTitle>
          <CardDescription>
            Most countries require a local tax identification number before you
            can open a bank account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-2 text-sm">
            <p>
              <span className="text-muted-foreground">Destination:</span>{" "}
              <span className="font-medium">{wizard.destinationCountry}</span>
            </p>
            <p>
              <span className="text-muted-foreground">Current savings:</span>{" "}
              <span className="font-medium tabular-nums">
                {wizard.incomeCurrency} {wizard.savingsAvailable.toLocaleString()}
              </span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Check the Visa & Legal page for tax ID tasks. A local bank account
              is typically required for rent deposits, utility payments, and
              receiving local income.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* ── Banking Tasks ────────────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="size-4" />
            Banking Tasks
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {bankingTasks.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No banking-specific tasks found.
            </p>
          ) : (
            bankingTasks.map((task) => {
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
                    {task.notes && (
                      <span className="text-xs text-muted-foreground line-clamp-1">
                        {task.notes}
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

      {/* ── Provider Cards ───────────────────────────────────── */}
      <div>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Landmark className="size-4" />
          Banking Providers
        </h2>
        {bankingProviders.length === 0 ? (
          <Card>
            <CardContent className="py-6">
              <p className="text-sm text-muted-foreground text-center">
                No banking providers tracked yet. These will appear after setup.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {bankingProviders.map((prov) => (
              <Card key={prov.id}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between gap-2">
                    <span className="truncate">{prov.name}</span>
                    <StatusBadge status={prov.status} />
                  </CardTitle>
                  {prov.whatTheyDo && (
                    <CardDescription>{prov.whatTheyDo}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
                    <dt className="text-muted-foreground">Price</dt>
                    <dd>{prov.price}</dd>
                    <dt className="text-muted-foreground">Best for</dt>
                    <dd>{prov.bestUse}</dd>
                    {prov.weakness && (
                      <>
                        <dt className="text-muted-foreground">Weakness</dt>
                        <dd>{prov.weakness}</dd>
                      </>
                    )}
                  </dl>
                  <div className="flex items-center gap-2 mt-3">
                    {prov.recommended && (
                      <Badge variant="secondary">Recommended</Badge>
                    )}
                    {prov.link && (
                      <a
                        href={prov.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                      >
                        <ExternalLink className="size-3" />
                        Visit
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* ── Notes ────────────────────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <StickyNote className="size-4" />
            Banking Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Add notes about banking requirements, account comparisons, or questions..."
            value={noteValue}
            onChange={(e) => setNote(BANKING_NOTE_KEY, e.target.value)}
            className="min-h-24"
          />
        </CardContent>
      </Card>
    </div>
  )
}
