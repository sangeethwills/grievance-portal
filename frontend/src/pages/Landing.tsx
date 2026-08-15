import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Search, ShieldCheck, ArrowUpCircle, Users, BarChart3 } from "lucide-react";
import heroBg from "@/assets/hero-bg1.png";

const features = [
  { icon: FileText, title: "File Complaints", desc: "Submit grievances online with photos and location details" },
  { icon: Search, title: "Track Status", desc: "Real-time tracking of your complaint through every stage" },
  { icon: ArrowUpCircle, title: "Auto Escalation", desc: "Unresolved issues automatically escalate to higher authorities" },
  { icon: ShieldCheck, title: "Transparent Process", desc: "Full visibility into who is handling your complaint" },
  { icon: Users, title: "Multi-Level Review", desc: "Councillor → MLA → Chief Officer → IAS → State Commissioner → CM Cell" },
  { icon: BarChart3, title: "Analytics", desc: "Data-driven insights for better governance" },
];

const Landing = () => (
  <div className="flex flex-col">
    {/* Hero */}
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="City governance" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
      </div>
      <div className="container relative z-10 py-20">
        <div className="max-w-2xl animate-fade-in">
          <div className="mb-4 inline-block rounded-full bg-secondary/20 px-4 py-1.5">
            <span className="font-display text-sm font-semibold text-secondary-foreground/90">
              🏛️ Digital Governance Platform
            </span>
          </div>
          <h1 className="mb-6 font-display text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl">
            Your Voice,{" "}
            <span className="text-gradient-hero">Our Action</span>
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-primary-foreground/80 md:text-xl">
            File public grievances, track resolutions in real-time, and hold authorities accountable through a transparent escalation system.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/register">
              <Button size="lg" variant="secondary" className="font-display text-base font-semibold">
                Register & File Complaint
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="font-display text-base font-semibold">
                Sign In & Track Status
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="bg-background py-20">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground">How It Works</h2>
          <p className="mt-3 text-muted-foreground">A transparent, multi-level grievance redressal system</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Card key={i} className="border-border bg-card shadow-card transition-shadow hover:shadow-elevated" style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="flex flex-col items-start gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                  <f.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* Escalation Flow */}
    <section className="border-t border-border bg-muted/50 py-20">
      <div className="container">
        <h2 className="mb-12 text-center font-display text-3xl font-bold text-foreground">Escalation Chain</h2>
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-4">
          {["Citizen", "Councillor", "MLA", "Chief Officer", "IAS Officer", "State Commissioner", "CM Cell"].map((role, i, arr) => (
            <div key={role} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`flex h-16 w-16 items-center justify-center rounded-full font-display text-sm font-bold ${i === 0 ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground"}`}>
                  {i + 1}
                </div>
                <span className="mt-2 text-center font-display text-xs font-semibold text-foreground max-w-[80px]">{role}</span>
              </div>
              {i < arr.length - 1 && (
                <div className="mx-2 h-0.5 w-8 bg-border md:w-12" />
              )}
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          If unresolved at any level, your complaint automatically escalates to the next authority.
        </p>
      </div>
    </section>

    {/* Footer */}
    <footer className="border-t border-border bg-card py-8">
      <div className="container text-center text-sm text-muted-foreground">
        © 2026 Public Grievance Portal. Built for transparent governance.
      </div>
    </footer>
  </div>
);

export default Landing;
