package com.grievanceportal.dto;

import lombok.Data;

import java.util.List;

@Data
public class ResolveRequest {
    private String actorName;
    private List<String> resolutionPhotos;
}
