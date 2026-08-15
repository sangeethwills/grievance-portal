import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Complaint } from "@/lib/mock-data";
import StatusBadge from "@/components/StatusBadge";
import { Link } from "react-router-dom";
import { Users, FileText, CheckCircle, AlertTriangle, TrendingUp, ArrowUpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const AdminDashboard = ({ complaints, onEscalate }: { complaints: Complaint[]; onEscalate: (id: string) => void }) => {
  const total = complaints.length;
  const resolved = complaints.filter((c) => c.status === "resolved").length;
  const pending = complaints.filter((c) => !["resolved", "rejected"].includes(c.status)).length;
  const critical = complaints.filter((c) => c.priority === "critical").length;

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">Admin Dashboard</h1>
        <p className="text-muted-foreground">Overview of all grievances across the system</p>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Total Complaints", value: total, icon: FileText, color: "text-foreground" },
          { label: "Pending", value: pending, icon: TrendingUp, color: "text-warning" },
          { label: "Resolved", value: resolved, icon: CheckCircle, color: "text-success" },
          { label: "Critical", value: critical, icon: AlertTriangle, color: "text-destructive" },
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

      <Card className="border-border shadow-card">
        <CardHeader>
          <CardTitle className="font-display">All Complaints</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {complaints.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{c.id}</span>
                    <StatusBadge status={c.status} />
                  </div>
                  <p className="mt-1 font-display text-sm font-medium text-foreground">{c.title}</p>
                  <p className="text-xs text-muted-foreground">{c.citizenName} • {c.location}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">{new Date(c.updatedAt).toLocaleDateString("en-IN")}</span>
                  {c.photos && c.photos.length > 0 && (
                    <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                      {c.photos.length} photo{c.photos.length > 1 ? "s" : ""}
                    </span>
                  )}
                  <Button size="sm" variant="outline" onClick={() => onEscalate(c.id)}>
                    <ArrowUpCircle className="mr-1 h-4 w-4" /> Escalate
                  </Button>
                  <Link to={`/complaint/${c.id}`}>
                    <Button size="sm" variant="ghost">View</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;
