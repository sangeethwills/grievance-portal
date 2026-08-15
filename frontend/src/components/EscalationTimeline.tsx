import type { TimelineEvent } from "@/lib/mock-data";
import { CheckCircle, Clock, ArrowUpCircle, User } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Submitted: <Clock className="h-4 w-4" />,
  "Under Review": <Clock className="h-4 w-4" />,
  "With Councillor": <ArrowUpCircle className="h-4 w-4" />,
  "With MLA": <ArrowUpCircle className="h-4 w-4" />,
  "With Chief Officer": <ArrowUpCircle className="h-4 w-4" />,
  "With IAS Officer": <ArrowUpCircle className="h-4 w-4" />,
  "With State Commissioner": <ArrowUpCircle className="h-4 w-4" />,
  "With CM Cell": <ArrowUpCircle className="h-4 w-4" />,
  "Action Taken": <CheckCircle className="h-4 w-4" />,
  Resolved: <CheckCircle className="h-4 w-4" />,
};

const EscalationTimeline = ({ events }: { events: TimelineEvent[] }) => (
  <div className="relative space-y-0">
    {events.map((event, i) => {
      const isLast = i === events.length - 1;
      const isResolved = event.status === "Resolved";
      return (
        <div key={i} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${isResolved ? "bg-success text-success-foreground" : "bg-secondary text-secondary-foreground"}`}>
              {iconMap[event.status] || <User className="h-4 w-4" />}
            </div>
            {!isLast && <div className="w-0.5 flex-1 bg-border" />}
          </div>
          <div className={`pb-6 ${isLast ? "pb-0" : ""}`}>
            <p className="font-display text-sm font-semibold text-foreground">{event.status}</p>
            <p className="text-sm text-muted-foreground">{event.description}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {event.by} • {event.role} • {new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
            </p>
          </div>
        </div>
      );
    })}
  </div>
);

export default EscalationTimeline;
