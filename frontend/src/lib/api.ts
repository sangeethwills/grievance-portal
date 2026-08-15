import axios from "axios";
import type { Complaint, User, UserRole } from "@/lib/mock-data";

// Base URL of the Java Spring Boot backend. Configure via .env (VITE_API_URL).
export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export interface LoginPayload {
  role: UserRole;
  name?: string;
  mobile?: string;
  email?: string;
}

export interface RegisterPayload {
  role: UserRole;
  name: string;
  mobile: string;
  email?: string;
}

export interface NewComplaintPayload {
  title: string;
  description: string;
  category: string;
  location: string;
  priority: "low" | "medium" | "high" | "critical";
  citizenName: string;
  citizenId: string;
  citizenEmail?: string;
  photos?: string[];
}

// ---- Auth ----
export const loginUser = async (payload: LoginPayload): Promise<User> => {
  const { data } = await api.post<User>("/auth/login", payload);
  return data;
};

export const registerUser = async (payload: RegisterPayload): Promise<User> => {
  const { data } = await api.post<User>("/auth/register", payload);
  return data;
};

// ---- Complaints ----
export const fetchComplaints = async (): Promise<Complaint[]> => {
  const { data } = await api.get<Complaint[]>("/complaints");
  return data;
};

export const fetchComplaintById = async (id: string): Promise<Complaint> => {
  const { data } = await api.get<Complaint>(`/complaints/${id}`);
  return data;
};

export const createComplaint = async (payload: NewComplaintPayload): Promise<Complaint> => {
  const { data } = await api.post<Complaint>("/complaints", payload);
  return data;
};

export const escalateComplaintByRole = async (
  id: string,
  actorRole: UserRole,
  actorName?: string
): Promise<Complaint> => {
  const { data } = await api.post<Complaint>(`/complaints/${id}/escalate-role`, {
    actorRole,
    actorName,
  });
  return data;
};

export const escalateComplaintAdmin = async (id: string): Promise<Complaint> => {
  const { data } = await api.post<Complaint>(`/complaints/${id}/escalate`, {});
  return data;
};

export const resolveComplaint = async (
  id: string,
  actorName?: string,
  resolutionPhotos?: string[]
): Promise<Complaint> => {
  const { data } = await api.post<Complaint>(`/complaints/${id}/resolve`, {
    actorName,
    resolutionPhotos,
  });
  return data;
};

// ---- Notifications ----
export const sendEmail = async (to: string, subject: string, text: string): Promise<void> => {
  await api.post("/email/send", { to, subject, text });
};
