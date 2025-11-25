package com.studentmanagement.repository;

import com.studentmanagement.model.Course;
import com.studentmanagement.model.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.DayOfWeek;
import java.util.List;

@Repository
public interface ScheduleRepository extends JpaRepository<Schedule, Long> {
    List<Schedule> findByCourse(Course course);

    @Query("SELECT s FROM Schedule s WHERE s.course.id = ?1 AND s.dayOfWeek = ?2")
    List<Schedule> findByCourseIdAndDayOfWeek(Long courseId, DayOfWeek dayOfWeek);

    @Query("SELECT s FROM Schedule s WHERE s.course.id = ?1 ORDER BY s.dayOfWeek, s.startTime")
    List<Schedule> findByCourseIdOrderByDayAndTime(Long courseId);

    @Query("SELECT s FROM Schedule s WHERE s.course.teacher.id = ?1 AND s.dayOfWeek = ?2")
    List<Schedule> findByTeacherIdAndDayOfWeek(Long teacherId, DayOfWeek dayOfWeek);

    @Query("SELECT s FROM Schedule s JOIN s.course.enrolledStudents st WHERE st.id = ?1 AND s.dayOfWeek = ?2")
    List<Schedule> findByStudentIdAndDayOfWeek(Long studentId, DayOfWeek dayOfWeek);
} 