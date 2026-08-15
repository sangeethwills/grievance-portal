import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield } from "lucide-react";
import type { User, UserRole } from "@/lib/mock-data";
import { toast } from "@/hooks/use-toast";

interface LoginProps {
  onLogin: (payload: { role: UserRole; name?: string; mobile?: string; email?: string }) => void;
}

const roleOptions: { value: UserRole; label: string }[] = [
  { value: "citizen", label: "Citizen" },
  { value: "councillor", label: "Councillor" },
  { value: "mla", label: "MLA" },
  { value: "chief_officer", label: "Chief Officer" },
  { value: "ias_officer", label: "IAS Officer" },
  { value: "state_commissioner", label: "State Department Commissioner" },
  { value: "cm_cell", label: "Chief Minister Cell" },
  { value: "admin", label: "Administrator" },
];

const Login = ({ onLogin }: LoginProps) => {
  const [role, setRole] = useState<UserRole>("citizen");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "citizen") {
      const gmailRegex = /^[A-Za-z0-9._%+-]+@gmail\.com$/;
      if (!gmailRegex.test(email.trim())) {
        toast({ title: "Invalid email", description: "Please enter a valid Gmail address." });
        return;
      }
      try {
        const raw = localStorage.getItem("users");
        const list = raw ? JSON.parse(raw) as User[] : [];
        const existing = list.find((u) => (u.email || "").toLowerCase() === email.trim().toLowerCase() && u.role === "citizen");
        if (!existing) {
          toast({ title: "Account not found", description: "Please register first." });
          return;
        }
        onLogin({ role, name: existing.name, mobile: existing.mobile, email: existing.email });
        return;
      } catch { /* fallthrough */ }
    }
    onLogin({
      role,
      name: name.trim(),
      mobile: mobile.trim(),
      email: role === "citizen" ? email.trim() : undefined,
    });
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-muted/30 px-4">
      <Card className="w-full max-w-md border-border shadow-elevated">
        <CardHeader className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary">
            <Shield className="h-7 w-7 text-primary-foreground" />
          </div>
          <CardTitle className="font-display text-2xl">Sign In</CardTitle>
          <CardDescription>Enter your details to access the grievance portal</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mobile">Mobile Number</Label>
              <Input
                id="mobile"
                placeholder="Enter your mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
              />
            </div>
            {role === "citizen" && (
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="space-y-2">
              <Label>Sign in as</Label>
              <Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roleOptions.map((r) => (
                    <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full font-display font-semibold" size="lg">
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
