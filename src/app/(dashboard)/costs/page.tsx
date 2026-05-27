"use client"

import { useMemo, useState } from "react"
import { DollarSign, TrendingDown, TrendingUp, Wallet } from "lucide-react"
import { useStore } from "@/lib/store"
import { ExpandableSection } from "@/components/shared/expandable-section"
import { ConfidenceBadge } from "@/components/shared/confidence-badge"
import { CostDisplay } from "@/components/shared/cost-display"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { CostConfidence, CostType } from "@/types/database"

const costTypeLabels: Record<CostType, string> = {
  per_person: "Per Person",
  household_total: "Total",
  household_monthly: "Monthly",
  one_off: "One-off",
  annual: "Annual",
}

const ALL_CONFIDENCES: CostConfidence[] = [
  "verified",
  "estimate",
  "needs_live_quote",
  "needs_official_confirmation",
  "user_input_required",
]

export default function CostsPage() {
  const { seed } = useStore()
  const costs = useMemo(() => seed?.costs ?? [], [seed?.costs])

  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeConfidence, setActiveConfidence] = useState<CostConfidence | null>(null)

  const categories = useMemo(
    () => Array.from(new Set(costs.map((c) => c.category))).sort(),
    [costs]
  )

  const currency = costs[0]?.currency ?? "EUR"

  const filtered = useMemo(() => {
    let result = costs
    if (activeCategory) result = result.filter((c) => c.category === activeCategory)
    if (activeConfidence) result = result.filter((c) => c.confidence === activeConfidence)
    return result
  }, [costs, activeCategory, activeConfidence])

  // --- totals ---
  const totals = useMemo(() => {
    const low = costs.reduce((s, c) => s + c.lowEstimate, 0)
    const realistic = costs.reduce((s, c) => s + c.realisticEstimate, 0)
    const high = costs.reduce((s, c) => s + c.highEstimate, 0)
    const monthly = costs
      .filter((c) => c.costType === "household_monthly")
      .reduce((s, c) => s + c.realisticEstimate, 0)
    return { low, realistic, high, monthly }
  }, [costs])

  const filteredTotals = useMemo(() => {
    const low = filtered.reduce((s, c) => s + c.lowEstimate, 0)
    const realistic = filtered.reduce((s, c) => s + c.realisticEstimate, 0)
    const high = filtered.reduce((s, c) => s + c.highEstimate, 0)
    return { low, realistic, high }
  }, [filtered])

  // --- category breakdown ---
  const categoryBreakdown = useMemo(
    () =>
      categories.map((cat) => {
        const items = costs.filter((c) => c.category === cat)
        const low = items.reduce((s, c) => s + c.lowEstimate, 0)
        const realistic = items.reduce((s, c) => s + c.realisticEstimate, 0)
        const high = items.reduce((s, c) => s + c.highEstimate, 0)
        return { category: cat, items, low, realistic, high }
      }),
    [costs, categories]
  )

  if (!seed) {
    return (
      <EmptyState
        title="No cost data yet"
        description="Complete the setup wizard to generate your cost matrix."
      />
    )
  }

  if (costs.length === 0) {
    return (
      <EmptyState
        icon={DollarSign}
        title="No costs found"
        description="Your relocation plan has no cost items yet."
      />
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Cost Matrix</h1>

      {/* ── Summary Cards ─────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <TrendingDown className="size-4" />
              Minimum
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">
              {currency} {totals.low.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <DollarSign className="size-4" />
              Realistic
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">
              {currency} {totals.realistic.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <TrendingUp className="size-4" />
              Comfortable
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">
              {currency} {totals.high.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Wallet className="size-4" />
              Monthly Ongoing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">
              {currency} {totals.monthly.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* ── Filters ───────────────────────────────────────── */}
      <div className="flex flex-col gap-3">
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
      </div>

      {/* ── Category Breakdown ────────────────────────────── */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-semibold">By Category</h2>
        {categoryBreakdown.map((group) => (
          <ExpandableSection
            key={group.category}
            className="rounded-xl border bg-card"
            summaryClassName="p-4"
            contentClassName="px-4 pb-4 pt-0"
            summary={
              <div className="flex flex-1 items-center justify-between gap-4 min-w-0">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-medium truncate">{group.category}</span>
                  <span className="text-xs text-muted-foreground">
                    {group.items.length} item{group.items.length !== 1 && "s"}
                  </span>
                </div>
                <div className="flex flex-col items-end gap-0.5 shrink-0">
                  <span className="font-medium tabular-nums">
                    {currency} {group.realistic.toLocaleString()}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {currency} {group.low.toLocaleString()} &ndash; {currency}{" "}
                    {group.high.toLocaleString()}
                  </span>
                </div>
              </div>
            }
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Realistic</TableHead>
                  <TableHead className="text-right">Range</TableHead>
                  <TableHead>Confidence</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {group.items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.title}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {costTypeLabels[item.costType]}
                    </TableCell>
                    <TableCell className="text-right">
                      <CostDisplay
                        low={item.lowEstimate}
                        realistic={item.realisticEstimate}
                        high={item.highEstimate}
                        currency={item.currency}
                        costType={item.costType}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <CostDisplay
                        low={item.lowEstimate}
                        realistic={item.realisticEstimate}
                        high={item.highEstimate}
                        currency={item.currency}
                        showRange
                      />
                    </TableCell>
                    <TableCell>
                      <ConfidenceBadge confidence={item.confidence} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ExpandableSection>
        ))}
      </div>

      {/* ── Full Detailed Table ───────────────────────────── */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-semibold">
          All Costs{" "}
          <span className="text-sm font-normal text-muted-foreground">
            ({filtered.length} item{filtered.length !== 1 && "s"})
          </span>
        </h2>
        <Card>
          <CardContent className="pt-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Realistic</TableHead>
                  <TableHead className="text-right">Range</TableHead>
                  <TableHead>Confidence</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.title}</TableCell>
                    <TableCell className="text-muted-foreground">{item.category}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {costTypeLabels[item.costType]}
                    </TableCell>
                    <TableCell className="text-right">
                      <CostDisplay
                        low={item.lowEstimate}
                        realistic={item.realisticEstimate}
                        high={item.highEstimate}
                        currency={item.currency}
                        costType={item.costType}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <CostDisplay
                        low={item.lowEstimate}
                        realistic={item.realisticEstimate}
                        high={item.highEstimate}
                        currency={item.currency}
                        showRange
                      />
                    </TableCell>
                    <TableCell>
                      <ConfidenceBadge confidence={item.confidence} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={3} className="font-semibold">
                    Total
                  </TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">
                    {currency} {filteredTotals.realistic.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right text-sm tabular-nums">
                    {currency} {filteredTotals.low.toLocaleString()} &ndash; {currency}{" "}
                    {filteredTotals.high.toLocaleString()}
                  </TableCell>
                  <TableCell />
                </TableRow>
              </TableFooter>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
