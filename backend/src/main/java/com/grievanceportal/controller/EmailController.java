package com.grievanceportal.controller;

import com.grievanceportal.dto.EmailRequest;
import com.grievanceportal.service.EmailService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/email")
public class EmailController {

    private final EmailService emailService;

    public EmailController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/send")
    public Map<String, Object> send(@Valid @RequestBody EmailRequest request) {
        emailService.send(request.getTo(), request.getSubject(),
                request.getText() != null ? request.getText() : request.getHtml());
        return Map.of("ok", true);
    }
}
