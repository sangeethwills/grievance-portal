import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Complaint } from "@/lib/mock-data";
import { getEstimatedResolutionTime } from "@/lib/mock-data";
import StatusBadge from "@/components/StatusBadge";
import { Plus, FileText, Clock, CheckCircle, AlertTriangle } from "lucide-react";

const CitizenDashboard = ({ userName, userId, complaints }: { userName?: string; userId: string; complaints: Complaint[] }) => {
  const myComplaints = complaints.filter((c) => c.citizenId === userId);
  const stats = {
    total: myComplaints.length,
    pending: myComplaints.filter((c) => !["resolved", "rejected"].includes(c.status)).length,
    resolved: myComplaints.filter((c) => c.status === "resolved").length,
    escalated: myComplaints.filter((c) => c.status.startsWith("escalated")).length,
  };

  return (
    <div className="container py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            {userName ? `Welcome, ${userName}` : "Welcome"}
          </h1>
          <p className="text-muted-foreground">Track and manage your filed complaints</p>
        </div>
        <Link to="/file-complaint">
          <Button className="font-display font-semibold">
            <Plus className="mr-2 h-4 w-4" /> File Complaint
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Total", value: stats.total, icon: FileText, color: "text-foreground" },
          { label: "Pending", value: stats.pending, icon: Clock, color: "text-warning" },
          { label: "Resolved", value: stats.resolved, icon: CheckCircle, color: "text-success" },
          { label: "Escalated", value: stats.escalated, icon: AlertTriangle, color: "text-accent" },
        ].map((s) => (
          <Card key={s.label} className="border-border shadow-card">
            <CardContent className="flex items-center gap-4 p-5">
              <s.icon className={`h-8 w-8 ${s.color}`} />
              <div>
                <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Complaints list */}
      <div className="space-y-4">
        {myComplaints.map((c) => (
          <Link key={c.id} to={`/complaint/${c.id}`}>
            <Card className="border-border shadow-card transition-all hover:shadow-elevated hover:-translate-y-0.5">
              <CardContent className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground">{c.id}</span>
                    <StatusBadge status={c.status} />
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      c.priority === "critical" ? "bg-destructive/10 text-destructive" :
                      c.priority === "high" ? "bg-accent/20 text-accent-foreground" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      {c.priority.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display font-semibold text-foreground">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.location} • {c.category}</p>
                  {c.status !== "resolved" && c.status !== "rejected" && (
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Expected resolution: {getEstimatedResolutionTime(c.priority)}</span>
                    </div>
                  )}
                  {c.photos && c.photos.length > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">{c.photos.length} photo{c.photos.length > 1 ? "s" : ""} attached</p>
                  )}
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <p>Filed: {new Date(c.createdAt).toLocaleDateString("en-IN")}</p>
                  <p>Updated: {new Date(c.updatedAt).toLocaleDateString("en-IN")}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CitizenDashboard;
