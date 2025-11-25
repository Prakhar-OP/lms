package com.studentmanagement.repository;

import com.studentmanagement.model.Assignment;
import com.studentmanagement.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    List<Assignment> findByCourse(Course course);

    @Query("SELECT a FROM Assignment a WHERE a.course.id = ?1 AND a.dueDate > ?2")
    List<Assignment> findUpcomingAssignments(Long courseId, LocalDateTime now);

    @Query("SELECT a FROM Assignment a WHERE a.course.id = ?1 AND a.type = ?2")
    List<Assignment> findByCourseIdAndType(Long courseId, Assignment.AssignmentType type);

    @Query("SELECT a FROM Assignment a WHERE a.course.teacher.id = ?1 AND a.dueDate > ?2")
    List<Assignment> findUpcomingAssignmentsByTeacher(Long teacherId, LocalDateTime now);

    @Query("SELECT a FROM Assignment a JOIN a.course.enrolledStudents s WHERE s.id = ?1 AND a.dueDate > ?2")
    List<Assignment> findUpcomingAssignmentsByStudent(Long studentId, LocalDateTime now);

    @Query("SELECT a FROM Assignment a WHERE a.course.id = ?1 AND a.dueDate BETWEEN ?2 AND ?3")
    List<Assignment> findAssignmentsByDateRange(Long courseId, LocalDateTime start, LocalDateTime end);
} 