import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import type { User, UserRole, Complaint } from "@/lib/mock-data";
import { mockComplaints } from "@/lib/mock-data";
import {
  loginUser,
  registerUser,
  fetchComplaints,
  createComplaint,
  escalateComplaintByRole as apiEscalateByRole,
  escalateComplaintAdmin as apiEscalateAdmin,
  resolveComplaint as apiResolveComplaint,
} from "@/lib/api";
import Navbar from "@/components/layout/Navbar";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import CitizenDashboard from "@/pages/CitizenDashboard";
import FileComplaint from "@/pages/FileComplaint";
import ComplaintDetail from "@/pages/ComplaintDetail";
import OfficerDashboard from "@/pages/OfficerDashboard";
import AdminDashboard from "@/pages/AdminDashboard";
import NotFound from "@/pages/NotFound";
import { toast } from "@/hooks/use-toast";

const queryClient = new QueryClient();

const roleNames: Record<UserRole, string> = {
  citizen: "Rajesh Kumar",
  councillor: "Smt. Priya Sharma",
  mla: "Shri Vikram Singh",
  chief_officer: "Dr. Anita Desai",
  ias_officer: "Shri Arun Joshi",
  state_commissioner: "Shri Rajendra Prasad",
  cm_cell: "CM Office Representative",
  admin: "System Admin",
};

const App = () => {
  // The logged-in user is still cached on the device so a refresh keeps you signed in.
  // All complaint data now lives in the Spring Boot + MySQL backend.
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetchComplaints()
      .then((data) => {
        if (isMounted) setComplaints(data);
      })
      .catch(() => {
        // Backend not reachable yet (e.g. still starting up) - fall back to sample data
        // so the UI keeps working during development/demo.
        if (isMounted) setComplaints(mockComplaints);
        toast({
          title: "Backend unavailable",
          description: "Showing sample data. Start the Spring Boot server to load live data.",
        });
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    try {
      if (user) localStorage.setItem("user", JSON.stringify(user));
      else localStorage.removeItem("user");
    } catch {
      /* ignore storage errors */
    }
  }, [user]);

  const handleLogin = async (payload: { role: UserRole; name?: string; mobile?: string; email?: string }) => {
    try {
      const loggedInUser = await loginUser(payload);
      setUser(loggedInUser);
    } catch {
      // Fallback so the demo still works without the backend running.
      const role = payload.role;
      const name = payload.name || roleNames[role];
      const email = payload.email || (role === "citizen" ? "citizen@local" : `${role}@gov.in`);
      setUser({ id: "u1", name, email, role, mobile: payload.mobile });
      toast({ title: "Signed in offline", description: "Backend not reachable, using local session." });
    }
  };

  const handleRegister = async (payload: { role: UserRole; name: string; mobile: string; email?: string }) => {
    try {
      const newUser = await registerUser(payload);
      setUser(newUser);
      toast({ title: "Registered", description: "Account created successfully." });
    } catch {
      const id = `u${Date.now()}`;
      const email = payload.email || (payload.role === "citizen" ? "citizen@local" : `${payload.role}@gov.in`);
      setUser({ id, name: payload.name, email, role: payload.role, mobile: payload.mobile });
      toast({ title: "Registered offline", description: "Backend not reachable, using local session." });
    }
  };

  const addComplaint = async (c: Omit<Complaint, "id" | "createdAt" | "updatedAt" | "timeline">) => {
    try {
      const created = await createComplaint({
        title: c.title,
        description: c.description,
        category: c.category,
        location: c.location,
        priority: c.priority,
        citizenName: c.citizenName,
        citizenId: c.citizenId,
        citizenEmail: user?.email,
        photos: c.photos,
      });
      setComplaints((prev) => [created, ...prev]);
    } catch {
      const now = new Date().toISOString();
      const id = `GRV-${new Date().getFullYear()}-${String(complaints.length + 1).padStart(3, "0")}`;
      const timeline = [
        { date: now.split("T")[0], status: "Submitted", description: "Complaint filed by citizen", by: c.citizenName, role: "Citizen" },
      ];
      setComplaints((prev) => [{ ...c, id, createdAt: now, updatedAt: now, timeline, citizenEmail: user?.email }, ...prev]);
      toast({ title: "Saved offline", description: "Backend not reachable; complaint kept locally for this session." });
    }
  };

  const escalateComplaintByRole = async (id: string, actor: UserRole, actorName?: string) => {
    try {
      const updated = await apiEscalateByRole(id, actor, actorName);
      setComplaints((prev) => prev.map((c) => (c.id === id ? updated : c)));
    } catch {
      toast({ title: "Action failed", description: "Could not reach the backend. Please try again." });
    }
  };

  const resolveComplaint = async (id: string, actorName?: string, resolutionPhotos?: string[]) => {
    try {
      const updated = await apiResolveComplaint(id, actorName, resolutionPhotos);
      setComplaints((prev) => prev.map((c) => (c.id === id ? updated : c)));
    } catch {
      toast({ title: "Action failed", description: "Could not reach the backend. Please try again." });
    }
  };

  const escalateComplaint = async (id: string) => {
    try {
      const updated = await apiEscalateAdmin(id);
      setComplaints((prev) => prev.map((c) => (c.id === id ? updated : c)));
    } catch {
      toast({ title: "Action failed", description: "Could not reach the backend. Please try again." });
    }
  };

  const handleLogout = () => setUser(null);

  const getDashboard = () => {
    if (!user) return <Navigate to="/login" />;
    if (user.role === "citizen") return <CitizenDashboard userName={user.name} userId={user.id} complaints={complaints} />;
    if (user.role === "admin") return <AdminDashboard complaints={complaints} onEscalate={escalateComplaint} />;
    return (
      <OfficerDashboard
        role={user.role}
        complaints={complaints}
        onEscalate={(id) => escalateComplaintByRole(id, user.role, user.name)}
        onResolve={(id, photos) => resolveComplaint(id, user.name, photos)}
      />
    );
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted-foreground">
        Loading grievance portal...
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Navbar user={user} onLogout={handleLogout} />
          <Routes>
            <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Landing />} />
            <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} />
            <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register onRegister={handleRegister} />} />
            <Route path="/dashboard" element={getDashboard()} />
            <Route
              path="/file-complaint"
              element={
                user?.role === "citizen"
                  ? (
                    <FileComplaint
                      onSubmit={(payload) =>
                        addComplaint({
                          title: payload.title,
                          description: payload.description,
                          category: payload.category,
                          location: payload.location,
                          status: "submitted",
                          priority: payload.priority,
                          citizenName: user.name,
                          citizenId: user.id,
                          photos: payload.photos,
                        })
                      }
                    />
                  )
                  : <Navigate to="/dashboard" />
              }
            />
            <Route path="/complaint/:id" element={user ? <ComplaintDetail complaints={complaints} /> : <Navigate to="/login" />} />
            <Route
              path="/admin"
              element={
                user?.role === "admin"
                  ? <AdminDashboard complaints={complaints} onEscalate={escalateComplaint} />
                  : <Navigate to="/dashboard" />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
