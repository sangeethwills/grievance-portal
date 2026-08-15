import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Complaint } from "@/lib/mock-data";
import StatusBadge from "@/components/StatusBadge";
import type { UserRole, ComplaintStatus } from "@/lib/mock-data";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowUpCircle, Inbox, Upload, X } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const roleStatusMap: Record<string, ComplaintStatus[]> = {
  councillor: ["escalated_councillor"],
  mla: ["escalated_mla"],
  chief_officer: ["escalated_co"],
  ias_officer: ["escalated_ias"],
  state_commissioner: ["escalated_state_commissioner"],
  cm_cell: ["escalated_cm_cell"],
  admin: ["submitted", "under_review", "escalated_councillor", "escalated_mla", "escalated_co", "escalated_ias", "escalated_state_commissioner", "escalated_cm_cell"],
};

const roleLabels: Record<string, string> = {
  councillor: "Councillor",
  mla: "MLA",
  chief_officer: "Chief Officer",
  ias_officer: "IAS Officer",
  state_commissioner: "State Department Commissioner",
  cm_cell: "Chief Minister Cell",
  admin: "Administrator",
};

const OfficerDashboard = ({
  role,
  complaints,
  onEscalate,
  onResolve,
}: {
  role: UserRole;
  complaints: Complaint[];
  onEscalate: (id: string) => void;
  onResolve: (id: string, photos?: string[]) => void;
}) => {
  const statuses = roleStatusMap[role] || [];
  const roleComplaints = role === "admin" ? complaints : complaints.filter((c) => statuses.includes(c.status));
  
  const [resolveDialogOpen, setResolveDialogOpen] = useState(false);
  const [selectedComplaintId, setSelectedComplaintId] = useState<string | null>(null);
  const [resolutionPhotos, setResolutionPhotos] = useState<string[]>([]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setResolutionPhotos((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleResolveClick = (complaintId: string) => {
    setSelectedComplaintId(complaintId);
    setResolveDialogOpen(true);
  };

  const handleResolveConfirm = () => {
    if (selectedComplaintId) {
      onResolve(selectedComplaintId, resolutionPhotos);
      toast({ 
        title: "Marked as resolved", 
        description: `${selectedComplaintId} marked as resolved with ${resolutionPhotos.length} photo(s).` 
      });
      setResolveDialogOpen(false);
      setSelectedComplaintId(null);
      setResolutionPhotos([]);
    }
  };

  const removePhoto = (index: number) => {
    setResolutionPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
          {roleLabels[role]} Dashboard
        </h1>
        <p className="text-muted-foreground">
          {complaints.length} complaint{complaints.length !== 1 ? "s" : ""} requiring your attention
        </p>
      </div>

      {complaints.length === 0 ? (
        <Card className="border-border shadow-card">
          <CardContent className="flex flex-col items-center gap-4 py-16">
            <Inbox className="h-12 w-12 text-muted-foreground" />
            <p className="font-display text-lg font-medium text-muted-foreground">No pending complaints</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {roleComplaints.map((c) => (
            <Card key={c.id} className="border-border shadow-card transition-all hover:shadow-elevated">
              <CardContent className="p-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">{c.id}</span>
                      <StatusBadge status={c.status} />
                      <span className={`text-xs font-medium ${c.priority === "critical" ? "text-destructive" : c.priority === "high" ? "text-accent" : "text-muted-foreground"}`}>
                        {c.priority.toUpperCase()}
                      </span>
                    </div>
                    <Link to={`/complaint/${c.id}`}>
                      <h3 className="mt-1 font-display font-semibold text-foreground hover:text-secondary">{c.title}</h3>
                    </Link>
                    <p className="mt-1 text-sm text-muted-foreground">{c.location} • Filed by {c.citizenName}</p>
                    {c.photos && c.photos.length > 0 && (
                      <p className="mt-1 text-xs text-muted-foreground">{c.photos.length} photo{c.photos.length > 1 ? "s" : ""} attached</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => { onEscalate(c.id); toast({ title: "Complaint escalated", description: `${c.id} escalated to next authority.` }); }}
                    >
                      <ArrowUpCircle className="mr-1 h-4 w-4" /> Escalate
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleResolveClick(c.id)}
                    >
                      <CheckCircle className="mr-1 h-4 w-4" /> Resolve
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={resolveDialogOpen} onOpenChange={setResolveDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Resolve Complaint</DialogTitle>
            <DialogDescription>
              Upload photos showing the resolved complaint (optional but recommended)
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="resolution-photos">Resolution Photos</Label>
              <Input
                id="resolution-photos"
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                className="mt-2"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Upload photos showing the completed work
              </p>
            </div>
            {resolutionPhotos.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {resolutionPhotos.map((photo, idx) => (
                  <div key={idx} className="relative">
                    <img
                      src={photo}
                      alt={`Resolution ${idx + 1}`}
                      className="h-24 w-full rounded object-cover"
                    />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute right-1 top-1 h-6 w-6"
                      onClick={() => removePhoto(idx)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setResolveDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleResolveConfirm}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Mark as Resolved
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OfficerDashboard;
