"use client"

import { useMemo } from "react"
import {
  Ban,
  CheckCircle2,
  Circle,
  Home,
  List,
  MapPin,
  Search,
  Star,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react"
import { useStore } from "@/lib/store"
import { StatusBadge } from "@/components/shared/status-badge"
import { ExpandableSection } from "@/components/shared/expandable-section"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import type { Task, HousingStatus } from "@/types/database"

const LISTING_STATUS_OPTIONS: HousingStatus[] = [
  "shortlisted",
  "contacted",
  "viewing_booked",
  "viewed",
  "applied",
  "rejected",
]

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

export default function HousingPage() {
  const { state, seed, wizard, setTaskStatus, setDocStatus } = useStore()

  const searchZones = useMemo(() => seed?.searchZones ?? [], [seed?.searchZones])
  const excludedZones = seed?.excludedZones ?? []
  const housingListings = seed?.housingListings ?? []
  const neighbourhoods = seed?.neighbourhoods ?? []

  const housingTasks = useMemo(
    () => (seed?.tasks ?? []).filter((t) => t.category === "housing"),
    [seed?.tasks]
  )

  const primaryZones = useMemo(
    () => searchZones.filter((z) => z.priority === "primary"),
    [searchZones]
  )

  const secondaryZones = useMemo(
    () => searchZones.filter((z) => z.priority === "secondary"),
    [searchZones]
  )

  const mustHaves = useMemo(() => {
    if (!wizard) return []
    const priorities = wizard.priorities
    if (!priorities) return []
    return priorities.slice(0, Math.ceil(priorities.length / 2))
  }, [wizard])

  const niceToHaves = useMemo(() => {
    if (!wizard) return []
    const priorities = wizard.priorities
    if (!priorities) return []
    return priorities.slice(Math.ceil(priorities.length / 2))
  }, [wizard])

  if (!seed || !wizard) {
    return (
      <EmptyState
        title="No housing data"
        description="Complete the setup wizard to see your housing search information."
      />
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Housing</h1>

      <Tabs defaultValue="zones">
        <TabsList>
          <TabsTrigger value="zones">Search Zones</TabsTrigger>
          <TabsTrigger value="listings">Listings</TabsTrigger>
          <TabsTrigger value="neighbourhoods">Neighbourhoods</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="requirements">Requirements</TabsTrigger>
        </TabsList>

        {/* ── Search Zones ───────────────────────────────────── */}
        <TabsContent value="zones">
          <div className="flex flex-col gap-6 mt-4">
            {searchZones.length === 0 && excludedZones.length === 0 ? (
              <EmptyState
                icon={Search}
                title="No search zones defined"
                description="Add primary and secondary search zones to focus your housing search. You can manage these from the setup wizard or add them manually."
              />
            ) : (
              <>
                {primaryZones.length > 0 && (
                  <div>
                    <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Primary Zones
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {primaryZones.map((zone) => (
                        <Card key={zone.id}>
                          <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                              <Star className="size-4 text-amber-500" />
                              {zone.name}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
                              <dt className="text-muted-foreground">Platform Name</dt>
                              <dd>{zone.searchPlatformName || zone.name}</dd>
                              <dt className="text-muted-foreground">Transport</dt>
                              <dd>{zone.transport || "N/A"}</dd>
                              <dt className="text-muted-foreground">Why</dt>
                              <dd>{zone.whyIncluded || "No reason given"}</dd>
                            </dl>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {secondaryZones.length > 0 && (
                  <div>
                    <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Secondary Zones
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {secondaryZones.map((zone) => (
                        <Card key={zone.id}>
                          <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                              <MapPin className="size-4 text-muted-foreground" />
                              {zone.name}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
                              <dt className="text-muted-foreground">Platform Name</dt>
                              <dd>{zone.searchPlatformName || zone.name}</dd>
                              <dt className="text-muted-foreground">Transport</dt>
                              <dd>{zone.transport || "N/A"}</dd>
                              <dt className="text-muted-foreground">Why</dt>
                              <dd>{zone.whyIncluded || "No reason given"}</dd>
                            </dl>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {excludedZones.length > 0 && (
                  <div>
                    <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Excluded Zones
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {excludedZones.map((zone, i) => (
                        <Card key={i}>
                          <CardContent className="flex items-start gap-3 py-3">
                            <Ban className="size-4 shrink-0 text-destructive mt-0.5" />
                            <div className="flex flex-col gap-0.5">
                              <span className="text-sm font-medium">{zone.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {zone.reason}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </TabsContent>

        {/* ── Listings ───────────────────────────────────────── */}
        <TabsContent value="listings">
          <div className="flex flex-col gap-3 mt-4">
            {housingListings.length === 0 ? (
              <EmptyState
                icon={Home}
                title="No listings yet"
                description="When you find potential apartments, add them here to track your applications and viewings. Listings can be added via the setup wizard or manually."
              />
            ) : (
              housingListings.map((listing) => {
                const effStatus =
                  (state.docStatus[listing.id] as HousingStatus | undefined) ??
                  listing.status

                return (
                  <ExpandableSection
                    key={listing.id}
                    className="rounded-xl border bg-card"
                    summaryClassName="p-4"
                    contentClassName="px-4 pb-4 pt-0"
                    summary={
                      <div className="flex items-center justify-between gap-3 min-w-0 w-full">
                        <div className="flex flex-col gap-1 min-w-0">
                          <span className="font-medium text-sm truncate">
                            {listing.title}
                          </span>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{listing.neighbourhood}</span>
                            <span className="tabular-nums">
                              EUR {listing.rent.toLocaleString()}/mo
                            </span>
                            <span>{listing.typology}</span>
                          </div>
                        </div>
                        <StatusBadge status={effStatus} />
                      </div>
                    }
                  >
                    {/* Details */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm mb-3">
                      <div>
                        <span className="text-muted-foreground">Area: </span>
                        <span className="tabular-nums">{listing.sqMetres} m2</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Floor: </span>
                        <span>{listing.floor}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Owner: </span>
                        <span className="capitalize">{listing.ownerType}</span>
                        {listing.ownerName && ` (${listing.ownerName})`}
                      </div>
                      {listing.builtYear && (
                        <div>
                          <span className="text-muted-foreground">Built: </span>
                          <span>{listing.builtYear}</span>
                        </div>
                      )}
                      {listing.listingRef && (
                        <div>
                          <span className="text-muted-foreground">Ref: </span>
                          <span>{listing.listingRef}</span>
                        </div>
                      )}
                    </div>

                    {/* Feature chips */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {listing.furnished && (
                        <Badge variant="secondary">Furnished</Badge>
                      )}
                      {listing.hasAC && <Badge variant="secondary">AC</Badge>}
                      {listing.hasLift && <Badge variant="secondary">Lift</Badge>}
                      {listing.hasBalcony && (
                        <Badge variant="secondary">Balcony</Badge>
                      )}
                      {listing.equippedKitchen && (
                        <Badge variant="secondary">Equipped Kitchen</Badge>
                      )}
                    </div>

                    {/* Pros/Cons */}
                    {(listing.pros.length > 0 || listing.cons.length > 0) && (
                      <div className="flex flex-col gap-2 mb-3">
                        {listing.pros.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {listing.pros.map((p, i) => (
                              <Badge key={i} variant="outline" className="text-green-600">
                                <ThumbsUp className="size-3 mr-1" />
                                {p}
                              </Badge>
                            ))}
                          </div>
                        )}
                        {listing.cons.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {listing.cons.map((c, i) => (
                              <Badge key={i} variant="outline" className="text-destructive">
                                <ThumbsDown className="size-3 mr-1" />
                                {c}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {listing.notes && (
                      <p className="text-xs text-muted-foreground mb-3">
                        {listing.notes}
                      </p>
                    )}

                    {listing.url && (
                      <a
                        href={listing.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline mb-3 inline-block"
                      >
                        View listing
                      </a>
                    )}

                    {/* Status buttons */}
                    <Separator className="mb-3" />
                    <div className="flex flex-wrap gap-1.5">
                      {LISTING_STATUS_OPTIONS.map((s) => (
                        <Button
                          key={s}
                          size="xs"
                          variant={effStatus === s ? "default" : "outline"}
                          onClick={() => setDocStatus(listing.id, s)}
                        >
                          {s.replace(/_/g, " ")}
                        </Button>
                      ))}
                    </div>
                  </ExpandableSection>
                )
              })
            )}
          </div>
        </TabsContent>

        {/* ── Neighbourhoods ─────────────────────────────────── */}
        <TabsContent value="neighbourhoods">
          <div className="flex flex-col gap-4 mt-4">
            {neighbourhoods.length === 0 ? (
              <EmptyState
                icon={MapPin}
                title="No neighbourhoods tracked"
                description="Add neighbourhoods you're considering to compare safety, transport, amenities, and more."
              />
            ) : (
              neighbourhoods.map((n) => (
                <Card key={n.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {n.name}
                      {n.recommended && (
                        <Badge variant="secondary">Recommended</Badge>
                      )}
                    </CardTitle>
                    {n.estimatedRent && (
                      <CardDescription>
                        Est. rent: {n.estimatedRent}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent>
                    <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm mb-3">
                      <div>
                        <span className="text-muted-foreground">Safety: </span>
                        <span>{n.safetyRating}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Transport: </span>
                        <span>{n.transport}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Fibre: </span>
                        <span>{n.fibreAvailable ? "Yes" : "No"}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Gym: </span>
                        <span>{n.gymAccess}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Cafes: </span>
                        <span>{n.cafeScene}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Supermarkets: </span>
                        <span>{n.supermarkets}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Night Safety: </span>
                        <span>{n.nightSafety}</span>
                      </div>
                    </dl>

                    {(n.pros.length > 0 || n.cons.length > 0) && (
                      <div className="flex flex-col gap-2">
                        {n.pros.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {n.pros.map((p, i) => (
                              <Badge key={i} variant="secondary">
                                <ThumbsUp className="size-3 mr-1" />
                                {p}
                              </Badge>
                            ))}
                          </div>
                        )}
                        {n.cons.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {n.cons.map((c, i) => (
                              <Badge key={i} variant="outline" className="text-destructive">
                                <ThumbsDown className="size-3 mr-1" />
                                {c}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {n.notes && (
                      <p className="text-xs text-muted-foreground mt-2">
                        {n.notes}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* ── Tasks ──────────────────────────────────────────── */}
        <TabsContent value="tasks">
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Housing Tasks</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {housingTasks.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No housing-specific tasks found.
                </p>
              ) : (
                housingTasks.map((task) => {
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
                          onClick={() =>
                            setTaskStatus(task.id, true, "completed")
                          }
                          disabled={eff.completed}
                        >
                          <CheckCircle2 className="size-3" />
                          Done
                        </Button>
                        <Button
                          size="xs"
                          variant={
                            eff.status === "in_progress" ? "secondary" : "outline"
                          }
                          onClick={() =>
                            setTaskStatus(task.id, false, "in_progress")
                          }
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
        </TabsContent>

        {/* ── Requirements ───────────────────────────────────── */}
        <TabsContent value="requirements">
          <div className="grid gap-6 mt-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="size-4 text-amber-500" />
                  Must-Haves
                </CardTitle>
                <CardDescription>
                  Top priorities based on your setup answers
                </CardDescription>
              </CardHeader>
              <CardContent>
                {mustHaves.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No priorities set. Update your setup to define must-haves.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {mustHaves.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm"
                      >
                        <CheckCircle2 className="size-4 text-primary shrink-0" />
                        <span className="capitalize">{item.replace(/_/g, " ")}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <List className="size-4 text-muted-foreground" />
                  Nice-to-Haves
                </CardTitle>
                <CardDescription>
                  Lower priority preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                {niceToHaves.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No additional preferences set.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {niceToHaves.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm"
                      >
                        <Circle className="size-4 text-muted-foreground shrink-0" />
                        <span className="capitalize">{item.replace(/_/g, " ")}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>

            {/* Budget info */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Budget</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Target rent budget: </span>
                    <span className="font-bold tabular-nums">
                      {wizard.budgetCurrency} {wizard.targetRentBudget.toLocaleString()}/month
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Savings available: </span>
                    <span className="tabular-nums">
                      {wizard.incomeCurrency} {wizard.savingsAvailable.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Target move date: </span>
                    <span>{wizard.targetMoveDate || "Not set"}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
