import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories, getEstimatedResolutionTime } from "@/lib/mock-data";
import { toast } from "@/hooks/use-toast";
import { Upload, MapPin, Clock } from "lucide-react";

const FileComplaint = ({ onSubmit }: { onSubmit: (payload: { title: string; description: string; category: string; location: string; priority: "low" | "medium" | "high" | "critical"; photos?: string[] }) => void }) => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const [selectedPriority, setSelectedPriority] = useState<"low" | "medium" | "high" | "critical">("medium");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const readers = files.map(
      (file) =>
        new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error("Failed to read file"));
          reader.readAsDataURL(file);
        })
    );
    Promise.all(readers)
      .then((dataUrls) => setPhotos((prev) => [...prev, ...dataUrls]))
      .catch(() => {
        toast({ title: "Upload failed", description: "Could not read selected images." });
      })
      .finally(() => {
        if (fileInputRef.current) fileInputRef.current.value = "";
      });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const title = (formData.get("title") as string) || "";
    const description = (formData.get("description") as string) || "";
    const location = (formData.get("location") as string) || "";
    const category = (formData.get("category") as string) || "";
    const priority = (formData.get("priority") as "low" | "medium" | "high" | "critical") || "medium";
    onSubmit({ title, description, category, location, priority, photos });
    toast({ title: "Complaint Submitted!", description: "Your grievance has been registered." });
    navigate("/dashboard");
  };

  return (
    <div className="container max-w-2xl py-8">
      <Card className="border-border shadow-elevated">
        <CardHeader>
          <CardTitle className="font-display text-2xl">File a Grievance</CardTitle>
          <CardDescription>Provide details about your issue for faster resolution</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title">Subject</Label>
              <Input id="title" name="title" placeholder="Brief title of your complaint" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select name="category" required>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" placeholder="Describe the issue in detail..." rows={5} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="location" name="location" className="pl-10" placeholder="Area, Ward, City" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Priority</Label>
              <Select name="priority" defaultValue="medium" onValueChange={(v) => setSelectedPriority(v as "low" | "medium" | "high" | "critical")}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-3 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">
                  Estimated resolution time: <span className="font-semibold text-foreground">{getEstimatedResolutionTime(selectedPriority)}</span>
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Attach Photos (optional)</Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleFilesSelected}
              />
              <div
                className="flex h-24 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 transition-colors hover:border-secondary"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="text-center">
                  <Upload className="mx-auto h-6 w-6 text-muted-foreground" />
                  <p className="mt-1 text-sm text-muted-foreground">Click to upload</p>
                </div>
              </div>
              {photos.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {photos.map((src, idx) => (
                    <img key={idx} src={src} alt={`photo-${idx + 1}`} className="h-20 w-full rounded object-cover" />
                  ))}
                </div>
              )}
            </div>

            <Button type="submit" className="w-full font-display font-semibold" size="lg" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Complaint"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default FileComplaint;
