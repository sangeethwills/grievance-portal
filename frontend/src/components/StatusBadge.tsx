import { Badge } from "@/components/ui/badge";
import type { ComplaintStatus } from "@/lib/mock-data";
import { statusLabels } from "@/lib/mock-data";

const statusVariantMap: Record<ComplaintStatus, "default" | "secondary" | "destructive" | "outline"> = {
  submitted: "secondary",
  under_review: "outline",
  escalated_councillor: "outline",
  escalated_mla: "outline",
  escalated_co: "outline",
  escalated_ias: "destructive",
  escalated_state_commissioner: "destructive",
  escalated_cm_cell: "destructive",
  resolved: "default",
  rejected: "destructive",
};

const statusClassMap: Record<ComplaintStatus, string> = {
  submitted: "bg-info text-info-foreground",
  under_review: "bg-warning text-warning-foreground",
  escalated_councillor: "bg-warning/80 text-warning-foreground",
  escalated_mla: "bg-accent text-accent-foreground",
  escalated_co: "bg-destructive/70 text-destructive-foreground",
  escalated_ias: "bg-destructive text-destructive-foreground",
  escalated_state_commissioner: "bg-destructive text-destructive-foreground",
  escalated_cm_cell: "bg-destructive text-destructive-foreground",
  resolved: "bg-success text-success-foreground",
  rejected: "bg-destructive text-destructive-foreground",
};

const StatusBadge = ({ status }: { status: ComplaintStatus }) => (
  <Badge className={`${statusClassMap[status]} border-0 font-medium`}>
    {statusLabels[status]}
  </Badge>
);

export default StatusBadge;
