import { Badge } from "@/components/ui/badge"

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  not_started: { label: "Not Started", variant: "outline" },
  in_progress: { label: "In Progress", variant: "default" },
  completed: { label: "Completed", variant: "secondary" },
  blocked: { label: "Blocked", variant: "destructive" },
  deferred: { label: "Deferred", variant: "outline" },
  submitted: { label: "Submitted", variant: "default" },
  received: { label: "Received", variant: "secondary" },
  expired: { label: "Expired", variant: "destructive" },
  shortlisted: { label: "Shortlisted", variant: "outline" },
  contacted: { label: "Contacted", variant: "default" },
  viewing_booked: { label: "Viewing Booked", variant: "default" },
  viewed: { label: "Viewed", variant: "secondary" },
  applied: { label: "Applied", variant: "default" },
  rejected: { label: "Rejected", variant: "destructive" },
  secured: { label: "Secured", variant: "secondary" },
  open: { label: "Open", variant: "destructive" },
  mitigated: { label: "Mitigated", variant: "secondary" },
  accepted: { label: "Accepted", variant: "outline" },
  closed: { label: "Closed", variant: "secondary" },
  considering: { label: "Considering", variant: "outline" },
  chosen: { label: "Chosen", variant: "secondary" },
  recommended: { label: "Recommended", variant: "secondary" },
  active: { label: "Active", variant: "default" },
}

export function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || { label: status.replace(/_/g, " "), variant: "outline" as const }
  return <Badge variant={config.variant}>{config.label}</Badge>
}
