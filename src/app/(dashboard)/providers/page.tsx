"use client"

import { useMemo, useState } from "react"
import { ExternalLink, Star, Users } from "lucide-react"
import { useStore } from "@/lib/store"
import { StatusBadge } from "@/components/shared/status-badge"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type UserStatus = "considering" | "shortlisted" | "chosen" | "rejected"

const STATUS_OPTIONS: { value: UserStatus; label: string }[] = [
  { value: "considering", label: "Considering" },
  { value: "shortlisted", label: "Shortlisted" },
  { value: "chosen", label: "Chosen" },
  { value: "rejected", label: "Rejected" },
]

export default function ProvidersPage() {
  const { state, seed, setNote } = useStore()
  const providers = useMemo(() => seed?.providers ?? [], [seed?.providers])

  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const categories = useMemo(
    () => Array.from(new Set(providers.map((p) => p.category))).sort(),
    [providers]
  )

  const filtered = useMemo(() => {
    const list = activeCategory
      ? providers.filter((p) => p.category === activeCategory)
      : providers

    // Sort: recommended first, then by name
    return [...list].sort((a, b) => {
      if (a.recommended && !b.recommended) return -1
      if (!a.recommended && b.recommended) return 1
      return a.name.localeCompare(b.name)
    })
  }, [providers, activeCategory])

  function getUserStatus(providerId: string): string | null {
    return state.notes[`prov-status-${providerId}`] ?? null
  }

  function handleStatusChange(providerId: string, status: UserStatus) {
    const current = getUserStatus(providerId)
    if (current === status) {
      // Toggle off
      setNote(`prov-status-${providerId}`, "")
    } else {
      setNote(`prov-status-${providerId}`, status)
    }
  }

  function cardBorderClass(providerId: string, recommended: boolean): string {
    const userStatus = getUserStatus(providerId)
    if (userStatus === "chosen") return "border-green-500/50 ring-green-500/20"
    if (userStatus === "rejected") return "opacity-50"
    if (recommended) return "border-green-500/25"
    return ""
  }

  if (!seed) {
    return (
      <EmptyState
        title="No provider data yet"
        description="Complete the setup wizard to generate your provider list."
      />
    )
  }

  if (providers.length === 0) {
    return (
      <EmptyState
        icon={Users}
        title="No providers found"
        description="Your relocation plan has no provider recommendations yet."
      />
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Provider Comparison</h1>

      {/* ── Category Filter ───────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground">Category:</span>
        <Badge
          variant={activeCategory === null ? "default" : "outline"}
          className="cursor-pointer"
          onClick={() => setActiveCategory(null)}
        >
          All
        </Badge>
        {categories.map((cat) => (
          <Badge
            key={cat}
            variant={activeCategory === cat ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
          >
            {cat}
          </Badge>
        ))}
      </div>

      {/* ── Provider Grid ─────────────────────────────────── */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((provider) => {
          const userStatus = getUserStatus(provider.id)

          return (
            <Card
              key={provider.id}
              className={cardBorderClass(provider.id, provider.recommended)}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-2">
                  <span className="truncate">{provider.name}</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {provider.recommended && (
                      <Badge variant="secondary" className="gap-1">
                        <Star className="size-3" />
                        Recommended
                      </Badge>
                    )}
                    <StatusBadge status={userStatus || provider.status} />
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <Badge variant="outline" className="w-fit">
                  {provider.category}
                </Badge>

                {provider.whatTheyDo && (
                  <p className="text-sm text-muted-foreground">{provider.whatTheyDo}</p>
                )}

                <div className="grid gap-1.5 text-sm">
                  {provider.price && (
                    <div>
                      <span className="font-medium">Price: </span>
                      <span className="text-muted-foreground">{provider.price}</span>
                    </div>
                  )}
                  {provider.bestUse && (
                    <div>
                      <span className="font-medium">Best for: </span>
                      <span className="text-muted-foreground">{provider.bestUse}</span>
                    </div>
                  )}
                  {provider.weakness && (
                    <div>
                      <span className="font-medium">Weakness: </span>
                      <span className="text-muted-foreground">{provider.weakness}</span>
                    </div>
                  )}
                </div>

                {provider.link && (
                  <a
                    href={provider.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary underline underline-offset-4 hover:text-primary/80"
                  >
                    Visit website
                    <ExternalLink className="size-3" />
                  </a>
                )}

                {/* ── Status Buttons ──────────────────────── */}
                <div className="flex flex-wrap gap-1.5 pt-1 border-t">
                  {STATUS_OPTIONS.map((opt) => (
                    <Button
                      key={opt.value}
                      size="xs"
                      variant={userStatus === opt.value ? "default" : "outline"}
                      onClick={() => handleStatusChange(provider.id, opt.value)}
                    >
                      {opt.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
