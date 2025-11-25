package com.studentmanagement.repository;

import com.studentmanagement.model.Course;
import com.studentmanagement.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    Optional<Course> findByCourseCode(String courseCode);
    boolean existsByCourseCode(String courseCode);

    @Query("SELECT c FROM Course c WHERE c.teacher = ?1")
    List<Course> findByTeacher(User teacher);

    @Query("SELECT c FROM Course c JOIN c.enrolledStudents s WHERE s.id = ?1")
    List<Course> findByStudentId(Long studentId);

    @Query("SELECT c FROM Course c WHERE c.teacher.id = ?1")
    List<Course> findByTeacherId(Long teacherId);

    @Query("SELECT c FROM Course c WHERE c.name LIKE %?1% OR c.courseCode LIKE %?1%")
    List<Course> searchCourses(String searchTerm);
} 