import { Badge } from "@/components/ui/badge"

export function AssignedBadge({ assignedTo }: { assignedTo: string }) {
  return <Badge variant="outline">{assignedTo}</Badge>
}
