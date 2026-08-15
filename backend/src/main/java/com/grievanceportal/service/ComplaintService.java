package com.grievanceportal.service;

import com.grievanceportal.dto.ComplaintRequest;
import com.grievanceportal.dto.ResolveRequest;
import com.grievanceportal.exception.ResourceNotFoundException;
import com.grievanceportal.model.Complaint;
import com.grievanceportal.model.ComplaintStatus;
import com.grievanceportal.model.TimelineEvent;
import com.grievanceportal.model.UserRole;
import com.grievanceportal.repository.ComplaintRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

@Service
public class ComplaintService {

    private static final DateTimeFormatter ISO = DateTimeFormatter.ISO_LOCAL_DATE_TIME;

    // Mirrors the escalation chain each authority hands a complaint to next.
    private static final Map<UserRole, ComplaintStatus> NEXT_STATUS_BY_ROLE = new EnumMap<>(UserRole.class);
    static {
        NEXT_STATUS_BY_ROLE.put(UserRole.citizen, ComplaintStatus.under_review);
        NEXT_STATUS_BY_ROLE.put(UserRole.councillor, ComplaintStatus.escalated_mla);
        NEXT_STATUS_BY_ROLE.put(UserRole.mla, ComplaintStatus.escalated_co);
        NEXT_STATUS_BY_ROLE.put(UserRole.chief_officer, ComplaintStatus.escalated_ias);
        NEXT_STATUS_BY_ROLE.put(UserRole.ias_officer, ComplaintStatus.escalated_state_commissioner);
        NEXT_STATUS_BY_ROLE.put(UserRole.state_commissioner, ComplaintStatus.escalated_cm_cell);
        NEXT_STATUS_BY_ROLE.put(UserRole.cm_cell, ComplaintStatus.escalated_cm_cell);
        NEXT_STATUS_BY_ROLE.put(UserRole.admin, ComplaintStatus.under_review);
    }

    // Generic step-by-step order used by the admin "escalate" action.
    private static final List<ComplaintStatus> STATUS_ORDER = List.of(
            ComplaintStatus.submitted,
            ComplaintStatus.under_review,
            ComplaintStatus.escalated_councillor,
            ComplaintStatus.escalated_mla,
            ComplaintStatus.escalated_co,
            ComplaintStatus.escalated_ias,
            ComplaintStatus.escalated_state_commissioner,
            ComplaintStatus.escalated_cm_cell
    );

    private final ComplaintRepository complaintRepository;
    private final EmailService emailService;

    public ComplaintService(ComplaintRepository complaintRepository, EmailService emailService) {
        this.complaintRepository = complaintRepository;
        this.emailService = emailService;
    }

    public List<Complaint> findAll() {
        return complaintRepository.findAllByOrderByCreatedAtDesc();
    }

    public Complaint findById(String id) {
        return complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found: " + id));
    }

    @Transactional
    public Complaint create(ComplaintRequest request) {
        String now = LocalDateTime.now().format(ISO);
        long count = complaintRepository.count();
        String id = "GRV-" + LocalDate.now().getYear() + "-" + String.format("%03d", count + 1);

        Complaint complaint = new Complaint();
        complaint.setId(id);
        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setCategory(request.getCategory());
        complaint.setLocation(request.getLocation());
        complaint.setStatus(ComplaintStatus.submitted);
        complaint.setPriority(request.getPriority());
        complaint.setCitizenName(request.getCitizenName());
        complaint.setCitizenId(request.getCitizenId());
        complaint.setCitizenEmail(request.getCitizenEmail());
        complaint.setCreatedAt(now);
        complaint.setUpdatedAt(now);
        if (request.getPhotos() != null) {
            complaint.setPhotos(request.getPhotos());
        }

        complaint.addTimelineEvent(new TimelineEvent(null, today(), "Submitted",
                "Complaint filed by citizen", request.getCitizenName(), "Citizen", null));

        return complaintRepository.save(complaint);
    }

    @Transactional
    public Complaint escalateByRole(String id, UserRole actorRole, String actorName) {
        Complaint complaint = findById(id);
        ComplaintStatus nextStatus = NEXT_STATUS_BY_ROLE.getOrDefault(actorRole, ComplaintStatus.under_review);

        complaint.setStatus(nextStatus);
        complaint.setUpdatedAt(LocalDateTime.now().format(ISO));
        complaint.addTimelineEvent(new TimelineEvent(null, today(), "Escalated",
                "Escalated by " + actorRole, actorName != null ? actorName : "System",
                actorRole.name().replace("_", " "), null));

        notifyCitizen(complaint, nextStatus.name(), actorName != null ? actorName : actorRole.name());
        return complaintRepository.save(complaint);
    }

    @Transactional
    public Complaint escalateAdmin(String id) {
        Complaint complaint = findById(id);
        int idx = STATUS_ORDER.indexOf(complaint.getStatus());
        int nextIdx = Math.min(idx + 1, STATUS_ORDER.size() - 1);
        ComplaintStatus nextStatus = STATUS_ORDER.get(nextIdx);

        complaint.setStatus(nextStatus);
        complaint.setUpdatedAt(LocalDateTime.now().format(ISO));
        complaint.addTimelineEvent(new TimelineEvent(null, today(), "Escalated",
                "Escalated by Admin", "System Admin", "Admin", null));

        notifyCitizen(complaint, nextStatus.name(), "Admin");
        return complaintRepository.save(complaint);
    }

    @Transactional
    public Complaint resolve(String id, ResolveRequest request) {
        Complaint complaint = findById(id);
        String actorName = request.getActorName() != null ? request.getActorName() : "Officer";
        List<String> resolutionPhotos = request.getResolutionPhotos();

        complaint.setStatus(ComplaintStatus.resolved);
        complaint.setUpdatedAt(LocalDateTime.now().format(ISO));
        if (resolutionPhotos != null) {
            complaint.setResolutionPhotos(resolutionPhotos);
        }

        String description = (resolutionPhotos != null && !resolutionPhotos.isEmpty())
                ? "Marked as resolved with " + resolutionPhotos.size() + " photo(s)"
                : "Marked as resolved";
        complaint.addTimelineEvent(new TimelineEvent(null, today(), "Resolved", description, actorName, "Officer", null));

        notifyCitizen(complaint, "resolved", actorName);
        return complaintRepository.save(complaint);
    }

    private void notifyCitizen(Complaint complaint, String nextStatus, String by) {
        if (complaint.getCitizenEmail() == null || complaint.getCitizenEmail().isBlank()) {
            return;
        }
        String subject = "Update on your complaint " + complaint.getId();
        String text = "Hello " + complaint.getCitizenName() + ",\n\n"
                + "Your complaint \"" + complaint.getTitle() + "\" has a status update:\n"
                + "New status: " + nextStatus.toUpperCase() + "\n"
                + "Updated by: " + by + "\n\n"
                + "Location: " + complaint.getLocation() + "\n"
                + "Category: " + complaint.getCategory() + "\n\n"
                + "You can view full details in the portal.";
        emailService.send(complaint.getCitizenEmail(), subject, text);
    }

    private String today() {
        return LocalDate.now().toString();
    }
}
