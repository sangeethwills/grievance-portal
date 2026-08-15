package com.grievanceportal.dto;

import com.grievanceportal.model.UserRole;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotNull
    private UserRole role;
    @NotBlank
    private String name;
    @NotBlank
    private String mobile;
    private String email;
}
