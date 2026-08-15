package com.grievanceportal.service;

import com.grievanceportal.dto.LoginRequest;
import com.grievanceportal.dto.RegisterRequest;
import com.grievanceportal.exception.BadRequestException;
import com.grievanceportal.model.User;
import com.grievanceportal.model.UserRole;
import com.grievanceportal.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.regex.Pattern;

@Service
public class UserService {

    private static final Pattern GMAIL_PATTERN = Pattern.compile("^[A-Za-z0-9._%+-]+@gmail\\.com$");

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User login(LoginRequest request) {
        UserRole role = request.getRole();

        if (role == UserRole.citizen) {
            String email = request.getEmail() == null ? "" : request.getEmail().trim();
            if (!GMAIL_PATTERN.matcher(email).matches()) {
                throw new BadRequestException("Please enter a valid Gmail address.");
            }
            return userRepository.findByEmailIgnoreCaseAndRole(email, UserRole.citizen)
                    .orElseThrow(() -> new BadRequestException("Account not found. Please register first."));
        }

        // Non-citizen roles (councillor, mla, officers, admin, ...) don't require pre-registration
        // in this portal - they sign in with their name/mobile, matching the original UI.
        String name = request.getName() == null || request.getName().isBlank()
                ? defaultNameFor(role)
                : request.getName().trim();
        String email = request.getEmail() != null ? request.getEmail().trim() : role + "@gov.in";

        User user = new User();
        user.setId("u-" + role);
        user.setName(name);
        user.setEmail(email);
        user.setRole(role);
        user.setMobile(request.getMobile());
        return user;
    }

    public User register(RegisterRequest request) {
        UserRole role = request.getRole();
        String email = request.getEmail() != null ? request.getEmail().trim() : "";

        if (role == UserRole.citizen) {
            if (!GMAIL_PATTERN.matcher(email).matches()) {
                throw new BadRequestException("Please enter a valid Gmail address.");
            }
            if (userRepository.existsByEmailIgnoreCase(email)) {
                throw new BadRequestException("Email already registered. Please sign in instead.");
            }
        } else if (email.isBlank()) {
            email = role + "@gov.in";
        }

        User user = new User();
        user.setId("u" + System.currentTimeMillis());
        user.setName(request.getName().trim());
        user.setEmail(email);
        user.setRole(role);
        user.setMobile(request.getMobile());
        return userRepository.save(user);
    }

    private String defaultNameFor(UserRole role) {
        return switch (role) {
            case councillor -> "Smt. Priya Sharma";
            case mla -> "Shri Vikram Singh";
            case chief_officer -> "Dr. Anita Desai";
            case ias_officer -> "Shri Arun Joshi";
            case state_commissioner -> "Shri Rajendra Prasad";
            case cm_cell -> "CM Office Representative";
            case admin -> "System Admin";
            default -> "Citizen";
        };
    }
}
