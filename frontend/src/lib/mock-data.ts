export type UserRole = "citizen" | "councillor" | "mla" | "chief_officer" | "ias_officer" | "state_commissioner" | "cm_cell" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  mobile?: string;
}

export type ComplaintStatus = "submitted" | "under_review" | "escalated_councillor" | "escalated_mla" | "escalated_co" | "escalated_ias" | "escalated_state_commissioner" | "escalated_cm_cell" | "resolved" | "rejected";

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  status: ComplaintStatus;
  priority: "low" | "medium" | "high" | "critical";
  citizenName: string;
  citizenId: string;
  citizenEmail?: string;
  createdAt: string;
  updatedAt: string;
  photos?: string[];
  resolutionPhotos?: string[];
  timeline: TimelineEvent[];
}

export interface TimelineEvent {
  date: string;
  status: string;
  description: string;
  by: string;
  role: string;
}

export const mockUser: User = {
  id: "u1",
  name: "Rajesh Kumar",
  email: "rajesh@example.com",
  role: "citizen",
};

export const statusLabels: Record<ComplaintStatus, string> = {
  submitted: "Submitted",
  under_review: "Under Review",
  escalated_councillor: "With Councillor",
  escalated_mla: "With MLA",
  escalated_co: "With Chief Officer",
  escalated_ias: "With IAS Officer",
  escalated_state_commissioner: "With State Commissioner",
  escalated_cm_cell: "With CM Cell",
  resolved: "Resolved",
  rejected: "Rejected",
};

export const statusColors: Record<ComplaintStatus, string> = {
  submitted: "info",
  under_review: "warning",
  escalated_councillor: "warning",
  escalated_mla: "warning",
  escalated_co: "warning",
  escalated_ias: "destructive",
  escalated_state_commissioner: "destructive",
  escalated_cm_cell: "destructive",
  resolved: "success",
  rejected: "destructive",
};

export const categories = [
  "Roads & Infrastructure",
  "Water Supply",
  "Sanitation & Waste",
  "Electricity",
  "Public Safety",
  "Education",
  "Healthcare",
  "Housing",
  "Other",
];

export const priorityResolutionTime: Record<string, string> = {
  critical: "24-48 hours",
  high: "3-7 days",
  medium: "7-15 days",
  low: "15-30 days",
};

export const getEstimatedResolutionTime = (priority: "low" | "medium" | "high" | "critical"): string => {
  return priorityResolutionTime[priority] || "15-30 days";
};

export const mockComplaints: Complaint[] = [
  {
    id: "GRV-2026-001",
    title: "Broken road near Sector 14 market",
    description: "Large potholes on the main road near Sector 14 market causing accidents. Multiple two-wheelers have skidded in the past week.",
    category: "Roads & Infrastructure",
    location: "Sector 14, Gurugram",
    status: "escalated_mla",
    priority: "high",
    citizenName: "Rajesh Kumar",
    citizenId: "u1",
    createdAt: "2026-01-15T10:30:00",
    updatedAt: "2026-02-10T14:20:00",
    timeline: [
      { date: "2026-01-15", status: "Submitted", description: "Complaint filed by citizen", by: "Rajesh Kumar", role: "Citizen" },
      { date: "2026-01-18", status: "Under Review", description: "Acknowledged and assigned for inspection", by: "System", role: "System" },
      { date: "2026-01-25", status: "With Councillor", description: "Forwarded to ward councillor for action", by: "Ward Office", role: "Admin" },
      { date: "2026-02-05", status: "With MLA", description: "Escalated due to no resolution in 10 days", by: "Smt. Priya Sharma", role: "Councillor" },
    ],
  },
  {
    id: "GRV-2026-002",
    title: "No water supply for 3 days",
    description: "Our colony has not received municipal water supply for the past 3 days. Tanker service also unavailable.",
    category: "Water Supply",
    location: "Ashok Nagar, Block C",
    status: "under_review",
    priority: "critical",
    citizenName: "Rajesh Kumar",
    citizenId: "u1",
    createdAt: "2026-02-10T08:00:00",
    updatedAt: "2026-02-11T09:15:00",
    timeline: [
      { date: "2026-02-10", status: "Submitted", description: "Complaint filed by citizen", by: "Rajesh Kumar", role: "Citizen" },
      { date: "2026-02-11", status: "Under Review", description: "Assigned to water department", by: "System", role: "System" },
    ],
  },
  {
    id: "GRV-2026-003",
    title: "Garbage not collected since a week",
    description: "Municipal garbage collection has stopped in our area. Waste is piling up causing health hazards.",
    category: "Sanitation & Waste",
    location: "Model Town, Phase 2",
    status: "resolved",
    priority: "medium",
    citizenName: "Anjali Verma",
    citizenId: "u2",
    createdAt: "2026-01-05T12:00:00",
    updatedAt: "2026-01-20T16:30:00",
    timeline: [
      { date: "2026-01-05", status: "Submitted", description: "Complaint filed", by: "Anjali Verma", role: "Citizen" },
      { date: "2026-01-07", status: "Under Review", description: "Assigned to sanitation dept", by: "System", role: "System" },
      { date: "2026-01-10", status: "With Councillor", description: "Forwarded for action", by: "Ward Office", role: "Admin" },
      { date: "2026-01-15", status: "Action Taken", description: "Sanitation crew dispatched", by: "Shri Mohan Lal", role: "Councillor" },
      { date: "2026-01-20", status: "Resolved", description: "Regular collection resumed. Verified by field officer.", by: "Shri Mohan Lal", role: "Councillor" },
    ],
  },
  {
    id: "GRV-2026-004",
    title: "Streetlights not working on MG Road",
    description: "All streetlights on MG Road between crossing 5 and 8 are non-functional for over 2 weeks.",
    category: "Electricity",
    location: "MG Road, Crossing 5-8",
    status: "escalated_councillor",
    priority: "medium",
    citizenName: "Suresh Patel",
    citizenId: "u3",
    createdAt: "2026-02-01T18:00:00",
    updatedAt: "2026-02-08T11:00:00",
    timeline: [
      { date: "2026-02-01", status: "Submitted", description: "Complaint filed", by: "Suresh Patel", role: "Citizen" },
      { date: "2026-02-03", status: "Under Review", description: "Assigned to electricity dept", by: "System", role: "System" },
      { date: "2026-02-08", status: "With Councillor", description: "Forwarded for resolution", by: "Ward Office", role: "Admin" },
    ],
  },
];
