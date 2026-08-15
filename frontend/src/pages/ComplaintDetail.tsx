import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { Complaint } from "@/lib/mock-data";
import { getEstimatedResolutionTime } from "@/lib/mock-data";
import StatusBadge from "@/components/StatusBadge";
import EscalationTimeline from "@/components/EscalationTimeline";
import { ArrowLeft, MapPin, Tag, Calendar, Clock, X, ChevronLeft, ChevronRight } from "lucide-react";

const ComplaintDetail = ({ complaints }: { complaints: Complaint[] }) => {
  const { id } = useParams();
  const complaint = complaints.find((c) => c.id === id);
  const [photoViewerOpen, setPhotoViewerOpen] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [currentPhotoType, setCurrentPhotoType] = useState<"complaint" | "resolution">("complaint");

  if (!complaint) {
    return (
      <div className="container py-20 text-center">
        <h2 className="font-display text-2xl font-bold text-foreground">Complaint Not Found</h2>
        <Link to="/dashboard"><Button className="mt-4">Back to Dashboard</Button></Link>
      </div>
    );
  }

  const openPhotoViewer = (index: number, type: "complaint" | "resolution") => {
    setCurrentPhotoIndex(index);
    setCurrentPhotoType(type);
    setPhotoViewerOpen(true);
  };

  const currentPhotos = currentPhotoType === "complaint" ? (complaint.photos || []) : (complaint.resolutionPhotos || []);

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % currentPhotos.length);
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + currentPhotos.length) % currentPhotos.length);
  };

  return (
    <div className="container max-w-3xl py-8">
      <Link to="/dashboard">
        <Button variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
        </Button>
      </Link>

      <Card className="border-border shadow-elevated">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-muted-foreground">{complaint.id}</span>
            <StatusBadge status={complaint.status} />
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
              complaint.priority === "critical" ? "bg-destructive/10 text-destructive" :
              complaint.priority === "high" ? "bg-accent/20 text-accent-foreground" :
              "bg-muted text-muted-foreground"
            }`}>
              {complaint.priority.toUpperCase()}
            </span>
          </div>
          <CardTitle className="font-display text-xl md:text-2xl">{complaint.title}</CardTitle>
          {complaint.status !== "resolved" && complaint.status !== "rejected" && (
            <div className="flex items-center gap-2 rounded-lg bg-info/10 p-3 text-sm">
              <Clock className="h-4 w-4 text-info" />
              <span className="text-muted-foreground">
                Expected resolution time: <span className="font-semibold text-foreground">{getEstimatedResolutionTime(complaint.priority)}</span>
              </span>
            </div>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-foreground leading-relaxed">{complaint.description}</p>

          {complaint.photos && complaint.photos.length > 0 && (
            <div>
              <h3 className="mb-3 font-display text-lg font-semibold text-foreground">Complaint Photos</h3>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {complaint.photos.map((src, idx) => (
                  <div
                    key={idx}
                    className="cursor-pointer overflow-hidden rounded-lg transition-transform hover:scale-105"
                    onClick={() => openPhotoViewer(idx, "complaint")}
                  >
                    <img src={src} alt={`Complaint photo ${idx + 1}`} className="h-32 w-full object-cover shadow-sm" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {complaint.resolutionPhotos && complaint.resolutionPhotos.length > 0 && (
            <div className="rounded-lg border border-success/20 bg-success/5 p-4">
              <h3 className="mb-3 font-display text-lg font-semibold text-success">Resolution Photos</h3>
              <p className="mb-3 text-sm text-muted-foreground">
                Photos showing the completed work and resolved complaint
              </p>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {complaint.resolutionPhotos.map((src, idx) => (
                  <div
                    key={idx}
                    className="cursor-pointer overflow-hidden rounded-lg transition-transform hover:scale-105"
                    onClick={() => openPhotoViewer(idx, "resolution")}
                  >
                    <img src={src} alt={`Resolution photo ${idx + 1}`} className="h-32 w-full object-cover shadow-sm" />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {complaint.location}</span>
            <span className="flex items-center gap-1"><Tag className="h-4 w-4" /> {complaint.category}</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {new Date(complaint.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="mb-4 font-display text-lg font-semibold text-foreground">Escalation Timeline</h3>
            <EscalationTimeline events={complaint.timeline} />
          </div>
        </CardContent>
      </Card>

      {/* Photo Viewer Dialog */}
      <Dialog open={photoViewerOpen} onOpenChange={setPhotoViewerOpen}>
        <DialogContent className="max-w-4xl p-0">
          <div className="relative bg-black">
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 z-10 text-white hover:bg-white/20"
              onClick={() => setPhotoViewerOpen(false)}
            >
              <X className="h-6 w-6" />
            </Button>
            
            {currentPhotos.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 top-1/2 z-10 -translate-y-1/2 text-white hover:bg-white/20"
                  onClick={prevPhoto}
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 z-10 -translate-y-1/2 text-white hover:bg-white/20"
                  onClick={nextPhoto}
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>
              </>
            )}

            <img
              src={currentPhotos[currentPhotoIndex]}
              alt={`${currentPhotoType === "complaint" ? "Complaint" : "Resolution"} photo ${currentPhotoIndex + 1}`}
              className="h-[80vh] w-full object-contain"
            />
            
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-4 py-2 text-sm text-white">
              {currentPhotoIndex + 1} / {currentPhotos.length}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ComplaintDetail;
