import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, LogOut, User,MessageSquare } from "lucide-react";
import type { User as UserType } from "@/lib/mock-data";

interface NavbarProps {
  user: UserType | null;
  onLogout: () => void;
}

const roleLabels: Record<string, string> = {
  citizen: "Citizen",
  councillor: "Councillor",
  mla: "MLA",
  chief_officer: "Chief Officer",
  ias_officer: "IAS Officer",
  state_commissioner: "State Department Commissioner",
  cm_cell: "Chief Minister Cell",
  admin: "Administrator",
};

const Navbar = ({ user, onLogout }: NavbarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const navLinks = user
    ? [
        { label: "Dashboard", href: "/dashboard" },
        ...(user.role === "citizen" ? [{ label: "File Complaint", href: "/file-complaint" }] : []),
        ...(user.role === "admin" ? [{ label: "Admin Panel", href: "/admin" }] : []),
      ]
    : [
        { label: "Home", href: "/" },
        { label: "Track Complaint", href: "/login" },
      ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
        <MessageSquare  size={24} />
          <span className="font-display text-lg font-bold text-foreground">
            Grievance<span className="text-secondary">Portal</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} to={link.href}>
              <Button
                variant={location.pathname === link.href ? "secondary" : "ghost"}
                size="sm"
              >
                {link.label}
              </Button>
            </Link>
          ))}
          {user ? (
            <div className="ml-4 flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">{roleLabels[user.role]}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={onLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <>
              <Link to="/login" className="ml-3">
                <Button size="sm">
                  <User className="mr-2 h-4 w-4" />
                  Sign In
                </Button>
              </Link>
              <Link to="/register" className="ml-2">
                <Button size="sm" variant="outline">
                  Register
                </Button>
              </Link>
            </>
          )}
        </nav>

        {/* Mobile nav */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <nav className="mt-8 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.href} to={link.href} onClick={() => setOpen(false)}>
                  <Button variant={location.pathname === link.href ? "secondary" : "ghost"} className="w-full justify-start">
                    {link.label}
                  </Button>
                </Link>
              ))}
              {user ? (
                <Button variant="ghost" className="mt-4 justify-start" onClick={() => { onLogout(); setOpen(false); }}>
                  <LogOut className="mr-2 h-4 w-4" /> Sign Out
                </Button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)}>
                    <Button className="mt-4 w-full">Sign In</Button>
                  </Link>
                  <Link to="/register" onClick={() => setOpen(false)}>
                    <Button variant="outline" className="mt-2 w-full">Register</Button>
                  </Link>
                </>
              )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navbar;
