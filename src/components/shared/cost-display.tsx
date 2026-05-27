import type { CostType } from "@/types/database"

const costTypeLabels: Record<CostType, string> = {
  per_person: "/person",
  household_total: " total",
  household_monthly: "/month",
  one_off: " one-off",
  annual: "/year",
}

interface CostDisplayProps {
  low: number
  realistic: number
  high: number
  currency: string
  costType?: CostType
  showRange?: boolean
}

export function CostDisplay({ low, realistic, high, currency, costType, showRange = false }: CostDisplayProps) {
  const suffix = costType ? costTypeLabels[costType] : ""

  if (showRange) {
    return (
      <span className="tabular-nums text-sm">
        {currency} {low.toLocaleString()} - {currency} {high.toLocaleString()}{suffix}
      </span>
    )
  }

  return (
    <span className="tabular-nums font-medium">
      {currency} {realistic.toLocaleString()}{suffix}
    </span>
  )
}
