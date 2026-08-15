package com.grievanceportal.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "complaint")
@Data
@NoArgsConstructor
public class Complaint {

    @Id
    private String id; // e.g. GRV-2026-001

    @Column(nullable = false)
    private String title;

    @Column(length = 4000)
    private String description;

    private String category;
    private String location;

    @Enumerated(EnumType.STRING)
    private ComplaintStatus status;

    @Enumerated(EnumType.STRING)
    private Priority priority;

    private String citizenName;
    private String citizenId;
    private String citizenEmail;

    private String createdAt;
    private String updatedAt;

    @ElementCollection
    @CollectionTable(name = "complaint_photo", joinColumns = @JoinColumn(name = "complaint_id"))
    @Column(name = "photo_url", columnDefinition = "LONGTEXT")
    private List<String> photos = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "complaint_resolution_photo", joinColumns = @JoinColumn(name = "complaint_id"))
    @Column(name = "photo_url", columnDefinition = "LONGTEXT")
    private List<String> resolutionPhotos = new ArrayList<>();

    @OneToMany(mappedBy = "complaint", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderColumn(name = "timeline_order")
    private List<TimelineEvent> timeline = new ArrayList<>();

    public void addTimelineEvent(TimelineEvent event) {
        event.setComplaint(this);
        this.timeline.add(event);
    }
}
