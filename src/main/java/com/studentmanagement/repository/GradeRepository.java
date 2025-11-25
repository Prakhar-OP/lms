package com.studentmanagement.repository;

import com.studentmanagement.model.Grade;
import com.studentmanagement.model.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface GradeRepository extends JpaRepository<Grade, Long> {
    List<Grade> findByStudent(StudentProfile student);

    @Query("SELECT g FROM Grade g WHERE g.student.id = ?1 AND g.course.id = ?2")
    List<Grade> findByStudentIdAndCourseId(Long studentId, Long courseId);

    @Query("SELECT g FROM Grade g WHERE g.assignment.id = ?1")
    List<Grade> findByAssignmentId(Long assignmentId);

    @Query("SELECT g FROM Grade g WHERE g.course.id = ?1 AND g.status = ?2")
    List<Grade> findByCourseIdAndStatus(Long courseId, Grade.GradeStatus status);

    @Query("SELECT AVG(g.score) FROM Grade g WHERE g.student.id = ?1 AND g.course.id = ?2")
    Optional<Double> findAverageGradeByStudentAndCourse(Long studentId, Long courseId);

    @Query("SELECT g FROM Grade g WHERE g.student.id = ?1 AND g.status = ?2")
    List<Grade> findByStudentIdAndStatus(Long studentId, Grade.GradeStatus status);

    @Query("SELECT g FROM Grade g WHERE g.gradedBy.id = ?1")
    List<Grade> findByGradedById(Long teacherId);

    @Query("SELECT g FROM Grade g WHERE g.student.id = ?1")
    List<Grade> findByStudentId(Long studentId);

    @Query("SELECT g FROM Grade g WHERE g.course.id = ?1")
    List<Grade> findByCourseId(Long courseId);
} 