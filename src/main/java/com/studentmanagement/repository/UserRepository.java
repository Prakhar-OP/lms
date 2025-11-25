package com.studentmanagement.repository;

import com.studentmanagement.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    Optional<User> findByVerificationToken(String token);
    Optional<User> findByPasswordResetToken(String token);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);

    @Query("SELECT u FROM User u WHERE ?1 MEMBER OF u.roles")
    List<User> findByRole(User.UserRole role);

    @Query("SELECT u FROM User u JOIN u.studentProfile sp WHERE sp.studentId = ?1")
    Optional<User> findByStudentId(String studentId);

    @Query("SELECT u FROM User u WHERE u.enabled = true")
    List<User> findAllActive();
} 