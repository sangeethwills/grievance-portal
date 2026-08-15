package com.grievanceportal.service;

import com.grievanceportal.model.*;
import com.grievanceportal.repository.ComplaintRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ComplaintRepository complaintRepository;

    public DataSeeder(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    @Override
    public void run(String... args) {
        if (complaintRepository.count() > 0) {
            return; // already seeded
        }

        seed("GRV-2026-001", "Broken road near Sector 14 market",
                "Large potholes on the main road near Sector 14 market causing accidents. Multiple two-wheelers have skidded in the past week.",
                "Roads & Infrastructure", "Sector 14, Gurugram", ComplaintStatus.escalated_mla, Priority.high,
                "Rajesh Kumar", "u1", "2026-01-15T10:30:00", "2026-02-10T14:20:00",
                new String[][]{
                        {"2026-01-15", "Submitted", "Complaint filed by citizen", "Rajesh Kumar", "Citizen"},
                        {"2026-01-18", "Under Review", "Acknowledged and assigned for inspection", "System", "System"},
                        {"2026-01-25", "With Councillor", "Forwarded to ward councillor for action", "Ward Office", "Admin"},
                        {"2026-02-05", "With MLA", "Escalated due to no resolution in 10 days", "Smt. Priya Sharma", "Councillor"},
                });

        seed("GRV-2026-002", "No water supply for 3 days",
                "Our colony has not received municipal water supply for the past 3 days. Tanker service also unavailable.",
                "Water Supply", "Ashok Nagar, Block C", ComplaintStatus.under_review, Priority.critical,
                "Rajesh Kumar", "u1", "2026-02-10T08:00:00", "2026-02-11T09:15:00",
                new String[][]{
                        {"2026-02-10", "Submitted", "Complaint filed by citizen", "Rajesh Kumar", "Citizen"},
                        {"2026-02-11", "Under Review", "Assigned to water department", "System", "System"},
                });

        seed("GRV-2026-003", "Garbage not collected since a week",
                "Municipal garbage collection has stopped in our area. Waste is piling up causing health hazards.",
                "Sanitation & Waste", "Model Town, Phase 2", ComplaintStatus.resolved, Priority.medium,
                "Anjali Verma", "u2", "2026-01-05T12:00:00", "2026-01-20T16:30:00",
                new String[][]{
                        {"2026-01-05", "Submitted", "Complaint filed", "Anjali Verma", "Citizen"},
                        {"2026-01-07", "Under Review", "Assigned to sanitation dept", "System", "System"},
                        {"2026-01-10", "With Councillor", "Forwarded for action", "Ward Office", "Admin"},
                        {"2026-01-15", "Action Taken", "Sanitation crew dispatched", "Shri Mohan Lal", "Councillor"},
                        {"2026-01-20", "Resolved", "Regular collection resumed. Verified by field officer.", "Shri Mohan Lal", "Councillor"},
                });

        seed("GRV-2026-004", "Streetlights not working on MG Road",
                "All streetlights on MG Road between crossing 5 and 8 are non-functional for over 2 weeks.",
                "Electricity", "MG Road, Crossing 5-8", ComplaintStatus.escalated_councillor, Priority.medium,
                "Suresh Patel", "u3", "2026-02-01T18:00:00", "2026-02-08T11:00:00",
                new String[][]{
                        {"2026-02-01", "Submitted", "Complaint filed", "Suresh Patel", "Citizen"},
                        {"2026-02-03", "Under Review", "Assigned to electricity dept", "System", "System"},
                        {"2026-02-08", "With Councillor", "Forwarded for resolution", "Ward Office", "Admin"},
                });
    }

    private void seed(String id, String title, String description, String category, String location,
                       ComplaintStatus status, Priority priority, String citizenName, String citizenId,
                       String createdAt, String updatedAt, String[][] events) {
        Complaint c = new Complaint();
        c.setId(id);
        c.setTitle(title);
        c.setDescription(description);
        c.setCategory(category);
        c.setLocation(location);
        c.setStatus(status);
        c.setPriority(priority);
        c.setCitizenName(citizenName);
        c.setCitizenId(citizenId);
        c.setCreatedAt(createdAt);
        c.setUpdatedAt(updatedAt);

        for (String[] e : events) {
            c.addTimelineEvent(new TimelineEvent(null, e[0], e[1], e[2], e[3], e[4], null));
        }
        complaintRepository.save(c);
    }
}
