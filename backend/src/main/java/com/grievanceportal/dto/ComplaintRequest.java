package com.grievanceportal.dto;

import com.grievanceportal.model.Priority;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.List;

@Data
public class ComplaintRequest {
    @NotBlank
    private String title;
    @NotBlank
    private String description;
    @NotBlank
    private String category;
    @NotBlank
    private String location;
    private Priority priority;
    private String citizenName;
    private String citizenId;
    private String citizenEmail;
    private List<String> photos;
}
