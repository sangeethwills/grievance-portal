package com.grievanceportal.controller;

import com.grievanceportal.dto.ComplaintRequest;
import com.grievanceportal.dto.EscalateRoleRequest;
import com.grievanceportal.dto.ResolveRequest;
import com.grievanceportal.model.Complaint;
import com.grievanceportal.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @GetMapping
    public List<Complaint> getAll() {
        return complaintService.findAll();
    }

    @GetMapping("/{id}")
    public Complaint getById(@PathVariable String id) {
        return complaintService.findById(id);
    }

    @PostMapping
    public Complaint create(@Valid @RequestBody ComplaintRequest request) {
        return complaintService.create(request);
    }

    @PostMapping("/{id}/escalate-role")
    public Complaint escalateByRole(@PathVariable String id, @RequestBody EscalateRoleRequest request) {
        return complaintService.escalateByRole(id, request.getActorRole(), request.getActorName());
    }

    @PostMapping("/{id}/escalate")
    public Complaint escalateAdmin(@PathVariable String id) {
        return complaintService.escalateAdmin(id);
    }

    @PostMapping("/{id}/resolve")
    public Complaint resolve(@PathVariable String id, @RequestBody ResolveRequest request) {
        return complaintService.resolve(id, request);
    }
}
