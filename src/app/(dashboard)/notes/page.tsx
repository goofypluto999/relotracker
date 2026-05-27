"use client"

import { useMemo, useState, useCallback } from "react"
import { ExternalLink, NotebookPen, Plus, X } from "lucide-react"
import { useStore } from "@/lib/store"
import { ConfidenceBadge } from "@/components/shared/confidence-badge"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import type { CostConfidence, Decision } from "@/types/database"

const ALL_CONFIDENCES: CostConfidence[] = [
  "verified",
  "estimate",
  "needs_live_quote",
  "needs_official_confirmation",
  "user_input_required",
]

interface DecisionFormData {
  title: string
  reason: string
  source: string
  impact: string
}

const EMPTY_FORM: DecisionFormData = { title: "", reason: "", source: "", impact: "" }

function isUrl(str: string): boolean {
  try {
    const url = new URL(str)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

export default function NotesPage() {
  const { state, seed, setNote } = useStore()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<DecisionFormData>(EMPTY_FORM)
  const [activeConfidence, setActiveConfidence] = useState<CostConfidence | null>(null)

  // Personal notes
  const personalNotes = state.notes["personal-notes"] ?? ""

  // Merge seed decisions + user-added decisions from notes
  const allDecisions: Decision[] = useMemo(() => {
    const seedDecisions = seed?.decisions ?? []
    const userDecisions: Decision[] = []
    for (const [key, value] of Object.entries(state.notes)) {
      if (key.startsWith("decision-") && value) {
        try {
          const parsed = JSON.parse(value) as Decision
          userDecisions.push(parsed)
        } catch {
          // ignore malformed
        }
      }
    }
    return [...seedDecisions, ...userDecisions]
  }, [seed?.decisions, state.notes])

  const filtered = useMemo(() => {
    if (!activeConfidence) return allDecisions
    return allDecisions.filter((d) => d.confidence === activeConfidence)
  }, [allDecisions, activeConfidence])

  const handleSave = useCallback(() => {
    if (!form.title.trim()) return

    const id = `decision-${Date.now()}`
    const decision: Decision = {
      id,
      title: form.title.trim(),
      date: new Date().toISOString().split("T")[0],
      reason: form.reason.trim(),
      source: form.source.trim(),
      confidence: "estimate",
      impact: form.impact.trim(),
      revisitDate: null,
      notes: "",
    }

    setNote(id, JSON.stringify(decision))
    setForm(EMPTY_FORM)
    setShowForm(false)
  }, [form, setNote])

  if (!seed) {
    return (
      <EmptyState
        title="No data yet"
        description="Complete the setup wizard to start tracking decisions and notes."
      />
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Notes & Decisions</h1>
        <Button
          size="sm"
          variant={showForm ? "secondary" : "default"}
          onClick={() => setShowForm((v) => !v)}
        >
          {showForm ? (
            <>
              <X className="size-3.5" />
              Cancel
            </>
          ) : (
            <>
              <Plus className="size-3.5" />
              Add Decision
            </>
          )}
        </Button>
      </div>

      {/* ── Inline Add Form ───────────────────────────────── */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">New Decision</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="dec-title">Title</Label>
              <Input
                id="dec-title"
                placeholder="Decision title"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="dec-reason">Reason</Label>
              <Textarea
                id="dec-reason"
                placeholder="Why this decision was made..."
                value={form.reason}
                onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="dec-source">Source</Label>
                <Input
                  id="dec-source"
                  placeholder="URL or reference"
                  value={form.source}
                  onChange={(e) => setForm((f) => ({ ...f, source: e.target.value }))}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="dec-impact">Impact</Label>
                <Input
                  id="dec-impact"
                  placeholder="e.g. Budget, Timeline, Housing"
                  value={form.impact}
                  onChange={(e) => setForm((f) => ({ ...f, impact: e.target.value }))}
                />
              </div>
            </div>
            <Button
              size="sm"
              onClick={handleSave}
              disabled={!form.title.trim()}
              className="self-start"
            >
              Save Decision
            </Button>
          </CardContent>
        </Card>
      )}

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

      {/* ── Decision Log Table ────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <NotebookPen className="size-4" />
            Decision Log ({filtered.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filtered.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">
              No decisions recorded yet.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead>Impact</TableHead>
                  <TableHead>Revisit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((dec) => {
                  const inlineNoteKey = `dec-note-${dec.id}`
                  const inlineNote = state.notes[inlineNoteKey] ?? ""

                  return (
                    <TableRow key={dec.id}>
                      <TableCell>
                        <div className="flex flex-col gap-1.5 min-w-[160px]">
                          <span className="font-medium">{dec.title}</span>
                          <Textarea
                            placeholder="Add a note..."
                            className="min-h-[40px] text-xs"
                            value={inlineNote}
                            onChange={(e) => setNote(inlineNoteKey, e.target.value)}
                          />
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground whitespace-nowrap">
                        {dec.date}
                      </TableCell>
                      <TableCell className="text-muted-foreground max-w-[200px]">
                        <span className="line-clamp-2">{dec.reason}</span>
                      </TableCell>
                      <TableCell>
                        {dec.source ? (
                          isUrl(dec.source) ? (
                            <a
                              href={dec.source}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-primary underline underline-offset-4 hover:text-primary/80"
                            >
                              Link
                              <ExternalLink className="size-3" />
                            </a>
                          ) : (
                            <span className="text-muted-foreground">{dec.source}</span>
                          )
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <ConfidenceBadge confidence={dec.confidence} />
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {dec.impact || "-"}
                      </TableCell>
                      <TableCell className="text-muted-foreground whitespace-nowrap">
                        {dec.revisitDate ?? "-"}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Separator />

      {/* ── Personal Notes ────────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <NotebookPen className="size-4" />
            Personal Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Jot down anything about your relocation here. Auto-saved as you type."
            className="min-h-[200px]"
            value={personalNotes}
            onChange={(e) => setNote("personal-notes", e.target.value)}
          />
        </CardContent>
      </Card>
    </div>
  )
}
