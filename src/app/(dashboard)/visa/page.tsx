"use client"

import { useMemo } from "react"
import { FileText, DollarSign, ExternalLink, Info } from "lucide-react"
import { useStore } from "@/lib/store"
import { VISA_TEMPLATES, getTemplateForRoute } from "@/data/templates"
import { StatusBadge } from "@/components/shared/status-badge"
import { ConfidenceBadge } from "@/components/shared/confidence-badge"
import { CostDisplay } from "@/components/shared/cost-display"
import { ExpandableSection } from "@/components/shared/expandable-section"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { DocumentStatus, CostType } from "@/types/database"

const DOC_STATUS_OPTIONS: DocumentStatus[] = [
  "not_started",
  "in_progress",
  "submitted",
  "received",
]

export default function VisaPage() {
  const { state, seed, wizard, setDocStatus } = useStore()

  const documents = seed?.documents ?? []
  const costs = seed?.costs ?? []
  const tasks = seed?.tasks ?? []

  const template = useMemo(() => {
    if (!wizard) return null
    return getTemplateForRoute(wizard.destinationCountry, wizard.visaType)
  }, [wizard])

  const visaCosts = useMemo(
    () => costs.filter((c) => c.category === "visa" || c.category === "documents"),
    [costs]
  )

  const visaTasks = useMemo(
    () => tasks.filter((t) => t.category === "visa"),
    [tasks]
  )

  if (!seed || !wizard) {
    return (
      <EmptyState
        title="No visa data"
        description="Complete the setup wizard to see your visa requirements."
      />
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Visa & Legal</h1>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="costs">Costs</TabsTrigger>
          <TabsTrigger value="links">Links</TabsTrigger>
        </TabsList>

        {/* ── Overview ───────────────────────────────────────── */}
        <TabsContent value="overview">
          <div className="grid gap-6 mt-4 lg:grid-cols-2">
            {/* Visa Details Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="size-4" />
                  {template?.visaName ?? wizard.visaType ?? "Visa Details"}
                </CardTitle>
                {template?.description && (
                  <CardDescription>{template.description}</CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                  <dt className="text-muted-foreground">Destination</dt>
                  <dd className="font-medium">
                    {wizard.destinationCity
                      ? `${wizard.destinationCity}, ${wizard.destinationCountry}`
                      : wizard.destinationCountry}
                  </dd>
                  <dt className="text-muted-foreground">Visa Code</dt>
                  <dd className="font-medium">{template?.visaCode ?? "N/A"}</dd>
                  <dt className="text-muted-foreground">Processing Time</dt>
                  <dd>{template?.processingTime ?? "Varies"}</dd>
                  <dt className="text-muted-foreground">Validity</dt>
                  <dd>{template?.validity ?? "Varies"}</dd>
                  <dt className="text-muted-foreground">Application Route</dt>
                  <dd>{template?.applicationRoute ?? "Check consulate"}</dd>
                </dl>
              </CardContent>
            </Card>

            {/* Income Threshold Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="size-4" />
                  Income Requirement
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <p className="text-2xl font-bold tabular-nums">
                  {template?.incomeRequirement ?? "Check requirements"}
                </p>
                <div className="flex flex-col gap-1 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Your declared income:</span>
                    <span className="font-medium tabular-nums">
                      {wizard.incomeCurrency} {wizard.estimatedMonthlyIncome.toLocaleString()}/month
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Employment type:</span>
                    <Badge variant="outline">
                      {wizard.employmentType.replace(/_/g, " ")}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Document status list */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Document Progress</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {documents.length === 0 ? (
                <p className="text-sm text-muted-foreground">No documents tracked.</p>
              ) : (
                documents.map((doc) => {
                  const effStatus = (state.docStatus[doc.id] ?? doc.status) as string
                  return (
                    <ExpandableSection
                      key={doc.id}
                      className="rounded-xl border bg-card"
                      summaryClassName="p-4"
                      contentClassName="px-4 pb-4 pt-0"
                      summary={
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="flex-1 truncate font-medium text-sm">
                            {doc.title}
                          </span>
                          <StatusBadge status={effStatus} />
                        </div>
                      }
                    >
                      {doc.description && (
                        <p className="text-sm text-muted-foreground mb-2">
                          {doc.description}
                        </p>
                      )}
                      {doc.notes && (
                        <p className="text-xs text-muted-foreground mb-2">
                          {doc.notes}
                        </p>
                      )}
                      {doc.provider && (
                        <p className="text-xs text-muted-foreground mb-2">
                          Provider: {doc.provider}
                        </p>
                      )}
                      {doc.cost > 0 && (
                        <p className="text-xs text-muted-foreground mb-3">
                          Cost: {doc.currency} {doc.cost}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-1.5">
                        {DOC_STATUS_OPTIONS.map((s) => (
                          <Button
                            key={s}
                            size="xs"
                            variant={effStatus === s ? "default" : "outline"}
                            onClick={() => setDocStatus(doc.id, s)}
                          >
                            {s.replace(/_/g, " ")}
                          </Button>
                        ))}
                      </div>
                    </ExpandableSection>
                  )
                })
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── Documents Table ────────────────────────────────── */}
        <TabsContent value="documents">
          <Card className="mt-4">
            <CardContent className="pt-4">
              {documents.length === 0 ? (
                <EmptyState
                  title="No documents"
                  description="Documents will appear after you complete setup."
                />
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Document</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Assigned To</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {documents.map((doc) => {
                      const effStatus = (state.docStatus[doc.id] ?? doc.status) as string
                      return (
                        <TableRow key={doc.id}>
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="font-medium">{doc.title}</span>
                              {doc.description && (
                                <span className="text-xs text-muted-foreground line-clamp-1">
                                  {doc.description}
                                </span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{doc.category.replace(/_/g, " ")}</Badge>
                          </TableCell>
                          <TableCell className="text-sm">{doc.assignedTo}</TableCell>
                          <TableCell>
                            <StatusBadge status={effStatus} />
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {DOC_STATUS_OPTIONS.map((s) => (
                                <Button
                                  key={s}
                                  size="xs"
                                  variant={effStatus === s ? "default" : "ghost"}
                                  onClick={() => setDocStatus(doc.id, s)}
                                >
                                  {s.replace(/_/g, " ")}
                                </Button>
                              ))}
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── Costs ──────────────────────────────────────────── */}
        <TabsContent value="costs">
          <div className="flex flex-col gap-3 mt-4">
            {visaCosts.length === 0 ? (
              <EmptyState
                title="No visa costs tracked"
                description="Cost estimates will appear after setup."
              />
            ) : (
              visaCosts.map((cost) => (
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
                    <p className="text-sm text-muted-foreground mb-2">
                      {cost.description}
                    </p>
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
              ))
            )}
          </div>
        </TabsContent>

        {/* ── Links ──────────────────────────────────────────── */}
        <TabsContent value="links">
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ExternalLink className="size-4" />
                Useful Links
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {(() => {
                const allLinks: { label: string; url: string }[] = []

                documents.forEach((d) => {
                  if (d.sourceUrl) allLinks.push({ label: d.title, url: d.sourceUrl })
                })
                visaCosts.forEach((c) => {
                  if (c.sourceUrl) allLinks.push({ label: c.title, url: c.sourceUrl })
                })

                if (allLinks.length === 0) {
                  return (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Info className="size-4" />
                      No external links have been added yet. Links from documents and costs
                      will appear here.
                    </div>
                  )
                }

                return allLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg border p-3 text-sm hover:bg-muted transition-colors"
                  >
                    <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" />
                    <span className="truncate">{link.label}</span>
                  </a>
                ))
              })()}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
