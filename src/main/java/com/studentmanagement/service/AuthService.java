package com.studentmanagement.service;

import com.studentmanagement.dto.AuthResponse;
import com.studentmanagement.dto.LoginRequest;
import com.studentmanagement.dto.PasswordChangeRequest;
import com.studentmanagement.dto.PasswordResetRequest;
import com.studentmanagement.dto.RegisterRequest;
import com.studentmanagement.model.User;
import com.studentmanagement.model.User.UserRole;
import com.studentmanagement.repository.UserRepository;
import com.studentmanagement.security.JwtTokenProvider;
import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;
import org.springframework.beans.factory.annotation.Value;

import jakarta.mail.internet.MimeMessage;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final AuthenticationManager authenticationManager;
    private final JavaMailSender mailSender;
    private final TemplateEngine templateEngine;

    @Value("${app.domain:http://localhost:3000}")
    private String appDomain;

    private static final int MAX_FAILED_ATTEMPTS = 5;
    private static final int LOCK_TIME_DURATION = 30; // minutes
    private static final String PASSWORD_RESET_TOKEN_PREFIX = "pwd_reset_";
    private static final String EMAIL_VERIFICATION_TOKEN_PREFIX = "email_verify_";

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        // Validate email format
        if (!isValidEmailFormat(request.getEmail())) {
            throw new IllegalArgumentException("Invalid email format");
        }

        // Check if email is already registered
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered");
        }

        // Validate password strength
        validatePasswordStrength(request.getPassword());

        // Create user with verification token
        User user = request.toUser();
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setEnabled(false); // User needs to verify email first
        user.setVerificationToken(generateToken(EMAIL_VERIFICATION_TOKEN_PREFIX));
        user.setVerificationTokenExpiry(LocalDateTime.now().plusHours(24));
        userRepository.save(user);

        // Send verification email
        sendVerificationEmail(user);

        // Return response without token since user needs to verify email
        return new AuthResponse(null, "Please check your email to verify your account");
    }

    public AuthResponse login(LoginRequest request) {
        try {
            User user = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            // Check if account is locked
            if (user.isAccountLocked()) {
                if (user.getLockTime().plusMinutes(LOCK_TIME_DURATION).isAfter(LocalDateTime.now())) {
                    throw new LockedException("Account is locked. Try again after " + 
                            user.getLockTime().plusMinutes(LOCK_TIME_DURATION));
                } else {
                    // Reset lock if lock time has expired
                    resetFailedAttempts(user);
                }
            }

            // Check if email is verified
            if (!user.isEnabled()) {
                throw new RuntimeException("Please verify your email first");
            }

            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );

            // Reset failed attempts on successful login
            resetFailedAttempts(user);

            String token = jwtTokenProvider.generateToken(authentication);
            return new AuthResponse(token);
        } catch (AuthenticationException e) {
            // Increment failed attempts
            incrementFailedAttempts(request.getEmail());
            throw e;
        }
    }

    @Transactional
    public void verifyEmail(String token) {
        User user = userRepository.findByVerificationToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid verification token"));

        if (user.getVerificationTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Verification token has expired");
        }

        user.setEnabled(true);
        user.setVerificationToken(null);
        user.setVerificationTokenExpiry(null);
        userRepository.save(user);
    }

    @Transactional
    public void requestPasswordReset(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Generate password reset token
        String token = generateToken(PASSWORD_RESET_TOKEN_PREFIX);
        user.setPasswordResetToken(token);
        user.setPasswordResetTokenExpiry(LocalDateTime.now().plusHours(1));
        userRepository.save(user);

        // Send password reset email
        sendPasswordResetEmail(user, token);
    }

    @Transactional
    public void resetPassword(PasswordResetRequest request) {
        User user = userRepository.findByPasswordResetToken(request.getToken())
                .orElseThrow(() -> new RuntimeException("Invalid password reset token"));

        if (user.getPasswordResetTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Password reset token has expired");
        }

        // Validate new password
        validatePasswordStrength(request.getNewPassword());

        // Update password
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.setPasswordResetToken(null);
        user.setPasswordResetTokenExpiry(null);
        userRepository.save(user);
    }

    @Transactional
    public void changePassword(Long userId, PasswordChangeRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Verify current password
        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new RuntimeException("Current password is incorrect");
        }

        // Validate new password
        validatePasswordStrength(request.getNewPassword());

        // Update password
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    @Transactional
    public void changeEmail(Long userId, String newEmail, String password) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Verify password
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Password is incorrect");
        }

        // Validate new email
        if (!isValidEmailFormat(newEmail)) {
            throw new IllegalArgumentException("Invalid email format");
        }

        // Check if email is already in use
        if (userRepository.findByEmail(newEmail).isPresent()) {
            throw new RuntimeException("Email is already in use");
        }

        // Generate verification token for new email
        String token = generateToken(EMAIL_VERIFICATION_TOKEN_PREFIX);
        user.setNewEmail(newEmail);
        user.setVerificationToken(token);
        user.setVerificationTokenExpiry(LocalDateTime.now().plusHours(24));
        userRepository.save(user);

        // Send email change verification email
        sendEmailChangeVerificationEmail(user, newEmail, token);
    }

    @Transactional
    public void verifyEmailChange(String token) {
        User user = userRepository.findByVerificationToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid verification token"));

        if (user.getVerificationTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Verification token has expired");
        }

        if (user.getNewEmail() == null) {
            throw new RuntimeException("No email change request found");
        }

        // Update email
        user.setEmail(user.getNewEmail());
        user.setNewEmail(null);
        user.setVerificationToken(null);
        user.setVerificationTokenExpiry(null);
        userRepository.save(user);
    }

    private void validatePasswordStrength(String password) {
        if (password == null || password.length() < 8) {
            throw new IllegalArgumentException("Password must be at least 8 characters long");
        }

        boolean hasDigit = false;
        boolean hasUpperCase = false;
        boolean hasLowerCase = false;
        boolean hasSpecialChar = false;

        for (char c : password.toCharArray()) {
            if (Character.isDigit(c)) hasDigit = true;
            else if (Character.isUpperCase(c)) hasUpperCase = true;
            else if (Character.isLowerCase(c)) hasLowerCase = true;
            else if ("@#$%^&+=!".indexOf(c) >= 0) hasSpecialChar = true;
        }

        if (!hasDigit || !hasUpperCase || !hasLowerCase || !hasSpecialChar) {
            throw new IllegalArgumentException(
                    "Password must contain at least one digit, one uppercase letter, " +
                    "one lowercase letter, and one special character");
        }
    }

    private boolean isValidEmailFormat(String email) {
        return email != null && email.matches("^[A-Za-z0-9+_.-]+@(.+)$");
    }

    private String generateToken(String prefix) {
        return prefix + UUID.randomUUID().toString();
    }

    private void incrementFailedAttempts(String email) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setFailedAttempts(user.getFailedAttempts() + 1);

            if (user.getFailedAttempts() >= MAX_FAILED_ATTEMPTS) {
                user.setAccountLocked(true);
                user.setLockTime(LocalDateTime.now());
            }

            userRepository.save(user);
        }
    }

    private void resetFailedAttempts(User user) {
        user.setFailedAttempts(0);
        user.setAccountLocked(false);
        user.setLockTime(null);
        userRepository.save(user);
    }

    private void sendVerificationEmail(User user) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            
            Context context = new Context();
            context.setVariable("name", user.getFirstName());
            context.setVariable("verificationLink", 
                    appDomain + "/verify-email?token=" + user.getVerificationToken());
            
            String content = templateEngine.process("email-verification", context);
            
            helper.setTo(user.getEmail());
            helper.setSubject("Verify your email address");
            helper.setText(content, true);
            
            mailSender.send(message);
            log.info("Verification email sent to: {}", user.getEmail());
        } catch (MessagingException e) {
            log.error("Failed to send verification email to: {}", user.getEmail(), e);
            throw new RuntimeException("Failed to send verification email");
        }
    }

    private void sendPasswordResetEmail(User user, String token) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            
            Context context = new Context();
            context.setVariable("name", user.getFirstName());
            context.setVariable("resetLink", 
                    appDomain + "/reset-password?token=" + token);
            
            String content = templateEngine.process("password-reset", context);
            
            helper.setTo(user.getEmail());
            helper.setSubject("Reset your password");
            helper.setText(content, true);
            
            mailSender.send(message);
            log.info("Password reset email sent to: {}", user.getEmail());
        } catch (MessagingException e) {
            log.error("Failed to send password reset email to: {}", user.getEmail(), e);
            throw new RuntimeException("Failed to send password reset email");
        }
    }

    private void sendEmailChangeVerificationEmail(User user, String newEmail, String token) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            
            Context context = new Context();
            context.setVariable("name", user.getFirstName());
            context.setVariable("newEmail", newEmail);
            context.setVariable("verificationLink", 
                    appDomain + "/verify-email-change?token=" + token);
            
            String content = templateEngine.process("email-change-verification", context);
            
            helper.setTo(newEmail);
            helper.setSubject("Verify your new email address");
            helper.setText(content, true);
            
            mailSender.send(message);
            log.info("Email change verification email sent to: {}", newEmail);
        } catch (MessagingException e) {
            log.error("Failed to send email change verification email to: {}", newEmail, e);
            throw new RuntimeException("Failed to send email change verification email");
        }
    }

    public Long getUserIdFromToken(String token) {
        String email = jwtTokenProvider.getUsernameFromToken(token);
        return userRepository.findByEmail(email)
                .map(User::getId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
} 