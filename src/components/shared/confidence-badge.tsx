import { Badge } from "@/components/ui/badge"
import type { CostConfidence } from "@/types/database"

const confidenceConfig: Record<CostConfidence, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  verified: { label: "Verified", variant: "secondary" },
  estimate: { label: "Estimate", variant: "outline" },
  needs_live_quote: { label: "Needs Quote", variant: "destructive" },
  needs_official_confirmation: { label: "Needs Confirmation", variant: "destructive" },
  user_input_required: { label: "Input Required", variant: "destructive" },
}

export function ConfidenceBadge({ confidence }: { confidence: CostConfidence }) {
  const config = confidenceConfig[confidence]
  return <Badge variant={config.variant}>{config.label}</Badge>
}
