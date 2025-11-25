package com.studentmanagement.repository;

import com.studentmanagement.model.Attendance;
import com.studentmanagement.model.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudent(StudentProfile student);

    @Query("SELECT a FROM Attendance a WHERE a.student.id = ?1 AND a.date = ?2")
    List<Attendance> findByStudentIdAndDate(Long studentId, LocalDate date);

    @Query("SELECT a FROM Attendance a WHERE a.course.id = ?1 AND a.date = ?2")
    List<Attendance> findByCourseIdAndDate(Long courseId, LocalDate date);

    @Query("SELECT a FROM Attendance a WHERE a.student.id = ?1 AND a.course.id = ?2 AND a.date BETWEEN ?3 AND ?4")
    List<Attendance> findByStudentIdAndCourseIdAndDateRange(Long studentId, Long courseId, LocalDate start, LocalDate end);

    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.student.id = ?1 AND a.course.id = ?2 AND a.status = ?3")
    Long countByStudentIdAndCourseIdAndStatus(Long studentId, Long courseId, Attendance.AttendanceStatus status);

    @Query("SELECT a FROM Attendance a WHERE a.course.teacher.id = ?1 AND a.date = ?2")
    List<Attendance> findByTeacherIdAndDate(Long teacherId, LocalDate date);

    @Query("SELECT a FROM Attendance a WHERE a.student.id = ?1")
    List<Attendance> findByStudentId(Long studentId);

    @Query("SELECT a FROM Attendance a WHERE a.course.id = ?1")
    List<Attendance> findByCourseId(Long courseId);
} 