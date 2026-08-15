package com.grievanceportal.dto;

import com.grievanceportal.model.UserRole;
import lombok.Data;

@Data
public class EscalateRoleRequest {
    private UserRole actorRole;
    private String actorName;
}
