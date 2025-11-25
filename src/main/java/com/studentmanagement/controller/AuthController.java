package com.studentmanagement.controller;

import com.studentmanagement.dto.AuthResponse;
import com.studentmanagement.dto.LoginRequest;
import com.studentmanagement.dto.PasswordChangeRequest;
import com.studentmanagement.dto.PasswordResetRequest;
import com.studentmanagement.dto.RegisterRequest;
import com.studentmanagement.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @GetMapping("/verify-email")
    public ResponseEntity<String> verifyEmail(@RequestParam String token) {
        authService.verifyEmail(token);
        return ResponseEntity.ok("Email verified successfully");
    }

    @PostMapping("/request-password-reset")
    public ResponseEntity<String> requestPasswordReset(@RequestParam String email) {
        authService.requestPasswordReset(email);
        return ResponseEntity.ok("Password reset email sent");
    }

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@Valid @RequestBody PasswordResetRequest request) {
        authService.resetPassword(request);
        return ResponseEntity.ok("Password reset successfully");
    }

    @PostMapping("/change-password")
    public ResponseEntity<String> changePassword(
            @RequestHeader("Authorization") String token,
            @Valid @RequestBody PasswordChangeRequest request) {
        Long userId = authService.getUserIdFromToken(token.substring(7));
        authService.changePassword(userId, request);
        return ResponseEntity.ok("Password changed successfully");
    }

    @PostMapping("/change-email")
    public ResponseEntity<String> changeEmail(
            @RequestHeader("Authorization") String token,
            @RequestParam String newEmail,
            @RequestParam String password) {
        Long userId = authService.getUserIdFromToken(token.substring(7));
        authService.changeEmail(userId, newEmail, password);
        return ResponseEntity.ok("Email change verification sent");
    }

    @GetMapping("/verify-email-change")
    public ResponseEntity<String> verifyEmailChange(@RequestParam String token) {
        authService.verifyEmailChange(token);
        return ResponseEntity.ok("Email changed successfully");
    }
} 