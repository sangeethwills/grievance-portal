package com.grievanceportal.repository;

import com.grievanceportal.model.User;
import com.grievanceportal.model.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, String> {
    Optional<User> findByEmailIgnoreCaseAndRole(String email, UserRole role);
    boolean existsByEmailIgnoreCase(String email);
}
