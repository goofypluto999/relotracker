"use client"

import { useMemo, useState } from "react"
import {
  AlertTriangle,
  ExternalLink,
  FileQuestion,
  MessageSquarePlus,
  SearchCheck,
} from "lucide-react"
import { useStore } from "@/lib/store"
import { ExpandableSection } from "@/components/shared/expandable-section"
import { ConfidenceBadge } from "@/components/shared/confidence-badge"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import type { CostConfidence } from "@/types/database"

const ALL_CONFIDENCES: CostConfidence[] = [
  "verified",
  "estimate",
  "needs_live_quote",
  "needs_official_confirmation",
  "user_input_required",
]

function borderColor(item: { confidence: string; needsLiveQuote: boolean; needsUserInput: boolean }) {
  if (item.confidence === "verified" && !item.needsLiveQuote && !item.needsUserInput) {
    return "border-green-500/40"
  }
  return "border-amber-500/40"
}

export default function ResearchPage() {
  const { state, seed, setNote } = useStore()
  const research = useMemo(() => seed?.research ?? [], [seed?.research])

  const [activeConfidence, setActiveConfidence] = useState<CostConfidence | null>(null)

  const filtered = useMemo(() => {
    if (!activeConfidence) return research
    return research.filter((r) => r.confidence === activeConfidence)
  }, [research, activeConfidence])

  const counts = useMemo(() => {
    const total = research.length
    const unverified = research.filter((r) => r.confidence !== "verified").length
    const needsQuote = research.filter((r) => r.needsLiveQuote).length
    const needsInput = research.filter((r) => r.needsUserInput).length
    return { total, unverified, needsQuote, needsInput }
  }, [research])

  if (!seed) {
    return (
      <EmptyState
        title="No research data yet"
        description="Complete the setup wizard to generate your research items."
      />
    )
  }

  if (research.length === 0) {
    return (
      <EmptyState
        icon={SearchCheck}
        title="No research items"
        description="Your relocation plan has no research items yet."
      />
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Research Validation</h1>

      {/* ── Summary Cards ─────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <SearchCheck className="size-4" />
              Total Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">{counts.total}</p>
          </CardContent>
        </Card>
        <Card className="border-amber-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <AlertTriangle className="size-4 text-amber-500" />
              Unverified
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">{counts.unverified}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <FileQuestion className="size-4" />
              Needs Live Quote
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">{counts.needsQuote}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MessageSquarePlus className="size-4" />
              Needs User Input
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">{counts.needsInput}</p>
          </CardContent>
        </Card>
      </div>

      {/* ── Confidence Filter ─────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground">Confidence:</span>
        <Badge
          variant={activeConfidence === null ? "default" : "outline"}
          className="cursor-pointer"
          onClick={() => setActiveConfidence(null)}
        >
          All
        </Badge>
        {ALL_CONFIDENCES.map((conf) => (
          <Badge
            key={conf}
            variant={activeConfidence === conf ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setActiveConfidence(conf === activeConfidence ? null : conf)}
          >
            {conf.replace(/_/g, " ")}
          </Badge>
        ))}
      </div>

      {/* ── Research Items ────────────────────────────────── */}
      <div className="flex flex-col gap-3">
        {filtered.map((item) => {
          const noteKey = `research-${item.id}`
          const note = state.notes[noteKey] ?? ""

          return (
            <ExpandableSection
              key={item.id}
              className={`rounded-xl border bg-card ${borderColor(item)}`}
              summaryClassName="p-4"
              contentClassName="px-4 pb-4 pt-0"
              summary={
                <div className="flex flex-1 items-center justify-between gap-4 min-w-0">
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="font-medium truncate">{item.title}</span>
                    <span className="text-xs text-muted-foreground">{item.section}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-sm font-semibold tabular-nums">
                      {item.figureValue}
                    </span>
                    <ConfidenceBadge confidence={item.confidence} />
                    {item.needsLiveQuote && (
                      <Badge variant="destructive">Live Quote</Badge>
                    )}
                    {item.needsUserInput && (
                      <Badge variant="destructive">Input Needed</Badge>
                    )}
                  </div>
                </div>
              }
            >
              <div className="flex flex-col gap-3">
                {item.notes && (
                  <p className="text-sm text-muted-foreground">{item.notes}</p>
                )}

                <div className="grid gap-2 text-sm sm:grid-cols-2">
                  {item.source && (
                    <div>
                      <span className="font-medium">Source: </span>
                      <span className="text-muted-foreground">{item.source}</span>
                    </div>
                  )}
                  {item.lastChecked && (
                    <div>
                      <span className="font-medium">Last Checked: </span>
                      <span className="text-muted-foreground">{item.lastChecked}</span>
                    </div>
                  )}
                  {item.sourceUrl && (
                    <div className="sm:col-span-2">
                      <span className="font-medium">Source URL: </span>
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-primary underline underline-offset-4 hover:text-primary/80"
                      >
                        {item.sourceUrl}
                        <ExternalLink className="size-3" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 text-sm">
                  {item.needsLiveQuote && (
                    <span className="text-amber-600">Requires a live quote from provider</span>
                  )}
                  {item.needsUserInput && (
                    <span className="text-amber-600">Requires your input to confirm</span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 pt-1">
                  <Label htmlFor={noteKey}>Your Notes</Label>
                  <Textarea
                    id={noteKey}
                    placeholder="Add your notes or corrections here..."
                    value={note}
                    onChange={(e) => setNote(noteKey, e.target.value)}
                    className="min-h-[64px]"
                  />
                </div>
              </div>
            </ExpandableSection>
          )
        })}
      </div>
    </div>
  )
}
