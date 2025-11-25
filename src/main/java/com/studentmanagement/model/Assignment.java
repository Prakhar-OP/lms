package com.studentmanagement.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;
import lombok.experimental.SuperBuilder;
import lombok.Builder;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "assignments")
@Getter
@Setter
@SuperBuilder
public class Assignment extends BaseEntity {

    @NotBlank
    private String title;

    @Column(length = 2000)
    private String description;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @NotNull
    private LocalDateTime dueDate;

    private Integer totalPoints;

    @OneToMany(mappedBy = "assignment", cascade = CascadeType.ALL)
    @Builder.Default
    private Set<Grade> submissions = new HashSet<>();

    @Enumerated(EnumType.STRING)
    private AssignmentType type;

    private String attachmentUrl;

    public Assignment() {
        // Default constructor required by JPA
    }

    public enum AssignmentType {
        HOMEWORK,
        QUIZ,
        PROJECT,
        EXAM,
        ESSAY
    }
} 