package com.grievanceportal.dto;

import com.grievanceportal.model.UserRole;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class LoginRequest {
    @NotNull
    private UserRole role;
    private String name;
    private String mobile;
    private String email;
}
