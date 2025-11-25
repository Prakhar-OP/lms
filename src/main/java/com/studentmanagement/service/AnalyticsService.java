package com.studentmanagement.service;

import com.studentmanagement.model.Attendance;
import com.studentmanagement.model.Course;
import com.studentmanagement.model.Grade;
import com.studentmanagement.model.User;
import com.studentmanagement.repository.AttendanceRepository;
import com.studentmanagement.repository.CourseRepository;
import com.studentmanagement.repository.GradeRepository;
import com.studentmanagement.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AnalyticsService {

    private final AttendanceRepository attendanceRepository;
    private final GradeRepository gradeRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    // Attendance Analytics
    public Map<String, Object> getStudentAttendanceAnalytics(Long studentId) {
        if (studentId == null) {
            throw new IllegalArgumentException("Student ID cannot be null");
        }

        List<Attendance> attendances = attendanceRepository.findByStudentId(studentId);
        Map<String, Object> analytics = new HashMap<>();

        // Calculate overall attendance rate
        long totalClasses = attendances.size();
        if (totalClasses == 0) {
            analytics.put("overallAttendanceRate", 0.0);
            analytics.put("courseAttendance", Collections.emptyMap());
            analytics.put("totalClasses", 0);
            analytics.put("presentClasses", 0);
            analytics.put("absentClasses", 0);
            return analytics;
        }

        long presentClasses = attendances.stream()
                .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT)
                .count();
        double attendanceRate = (double) presentClasses / totalClasses * 100;

        // Attendance by course
        Map<String, Double> courseAttendance = attendances.stream()
                .filter(a -> a.getCourse() != null)
                .collect(Collectors.groupingBy(
                        a -> a.getCourse().getName(),
                        Collectors.collectingAndThen(
                                Collectors.toList(),
                                list -> {
                                    if (list.isEmpty()) return 0.0;
                                    long present = list.stream()
                                            .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT)
                                            .count();
                                    return (double) present / list.size() * 100;
                                }
                        )
                ));

        analytics.put("overallAttendanceRate", attendanceRate);
        analytics.put("courseAttendance", courseAttendance);
        analytics.put("totalClasses", totalClasses);
        analytics.put("presentClasses", presentClasses);
        analytics.put("absentClasses", totalClasses - presentClasses);

        return analytics;
    }

    // Performance Analytics
    public Map<String, Object> getStudentPerformanceAnalytics(Long studentId) {
        if (studentId == null) {
            throw new IllegalArgumentException("Student ID cannot be null");
        }

        List<Grade> grades = gradeRepository.findByStudentId(studentId);
        Map<String, Object> analytics = new HashMap<>();

        if (grades.isEmpty()) {
            analytics.put("overallGPA", 0.0);
            analytics.put("coursePerformance", Collections.emptyMap());
            analytics.put("gradeDistribution", Collections.emptyMap());
            analytics.put("totalAssignments", 0);
            return analytics;
        }

        // Calculate overall GPA
        double overallGPA = grades.stream()
                .filter(g -> g.getScore() != null)
                .mapToDouble(Grade::getScore)
                .average()
                .orElse(0.0);

        // Performance by course
        Map<String, Double> coursePerformance = grades.stream()
                .filter(g -> g.getAssignment() != null && g.getAssignment().getCourse() != null)
                .collect(Collectors.groupingBy(
                        g -> g.getAssignment().getCourse().getName(),
                        Collectors.averagingDouble(Grade::getScore)
                ));

        // Grade distribution
        Map<String, Long> gradeDistribution = grades.stream()
                .filter(g -> g.getScore() != null)
                .collect(Collectors.groupingBy(
                        g -> getGradeCategory(g.getScore()),
                        Collectors.counting()
                ));

        analytics.put("overallGPA", overallGPA);
        analytics.put("coursePerformance", coursePerformance);
        analytics.put("gradeDistribution", gradeDistribution);
        analytics.put("totalAssignments", grades.size());

        return analytics;
    }

    // Course Analytics
    public Map<String, Object> getCourseAnalytics(Long courseId) {
        if (courseId == null) {
            throw new IllegalArgumentException("Course ID cannot be null");
        }

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new NoSuchElementException("Course not found"));

        List<Attendance> attendances = attendanceRepository.findByCourseId(courseId);
        List<Grade> grades = gradeRepository.findByCourseId(courseId);

        Map<String, Object> analytics = new HashMap<>();
        analytics.put("courseName", course.getName());

        if (attendances.isEmpty()) {
            analytics.put("attendanceRate", 0.0);
        } else {
            double attendanceRate = attendances.stream()
                    .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT)
                    .count() / (double) attendances.size() * 100;
            analytics.put("attendanceRate", attendanceRate);
        }

        if (grades.isEmpty()) {
            analytics.put("averageGrade", 0.0);
            analytics.put("gradeDistribution", Collections.emptyMap());
        } else {
            double averageGrade = grades.stream()
                    .filter(g -> g.getScore() != null)
                    .mapToDouble(Grade::getScore)
                    .average()
                    .orElse(0.0);
            analytics.put("averageGrade", averageGrade);

            Map<String, Long> gradeDistribution = grades.stream()
                    .filter(g -> g.getScore() != null)
                    .collect(Collectors.groupingBy(
                            g -> getGradeCategory(g.getScore()),
                            Collectors.counting()
                    ));
            analytics.put("gradeDistribution", gradeDistribution);
        }

        analytics.put("totalStudents", course.getEnrolledStudents().size());
        analytics.put("totalAssignments", grades.size());

        return analytics;
    }

    // Generate Progress Report
    public Map<String, Object> generateProgressReport(Long studentId) {
        if (studentId == null) {
            throw new IllegalArgumentException("Student ID cannot be null");
        }

        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new NoSuchElementException("Student not found"));

        if (student.getStudentProfile() == null) {
            throw new IllegalStateException("Student profile not found for user: " + studentId);
        }

        Map<String, Object> report = new HashMap<>();
        report.put("studentName", student.getFirstName() + " " + student.getLastName());
        report.put("studentId", student.getId());
        report.put("generatedDate", LocalDate.now());

        // Add attendance analytics
        report.put("attendance", getStudentAttendanceAnalytics(studentId));

        // Add performance analytics
        report.put("performance", getStudentPerformanceAnalytics(studentId));

        // Add course-specific analytics
        Set<Course> enrolledCourses = student.getStudentProfile().getEnrolledCourses();
        if (enrolledCourses != null && !enrolledCourses.isEmpty()) {
            Map<String, Map<String, Object>> courseAnalytics = enrolledCourses.stream()
                    .collect(Collectors.toMap(
                            Course::getName,
                            course -> getCourseAnalytics(course.getId())
                    ));
            report.put("courseAnalytics", courseAnalytics);
        } else {
            report.put("courseAnalytics", Collections.emptyMap());
        }

        return report;
    }

    // Teacher Analytics
    public Map<String, Object> getTeacherAnalytics(Long teacherId) {
        if (teacherId == null) {
            throw new IllegalArgumentException("Teacher ID cannot be null");
        }

        List<Course> courses = courseRepository.findByTeacherId(teacherId);
        Map<String, Object> analytics = new HashMap<>();

        if (courses.isEmpty()) {
            analytics.put("courseStats", Collections.emptyMap());
            analytics.put("overallAttendanceRate", 0.0);
            analytics.put("overallAverageGrade", 0.0);
            analytics.put("totalCourses", 0);
            analytics.put("totalStudents", 0);
            return analytics;
        }

        // Course statistics
        Map<String, Map<String, Object>> courseStats = courses.stream()
                .collect(Collectors.toMap(
                        Course::getName,
                        course -> {
                            Map<String, Object> stats = new HashMap<>();
                            List<Attendance> attendances = attendanceRepository.findByCourseId(course.getId());
                            List<Grade> grades = gradeRepository.findByCourseId(course.getId());

                            stats.put("totalStudents", course.getEnrolledStudents().size());
                            
                            if (attendances.isEmpty()) {
                                stats.put("attendanceRate", 0.0);
                            } else {
                                double attendanceRate = attendances.stream()
                                        .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT)
                                        .count() / (double) attendances.size() * 100;
                                stats.put("attendanceRate", attendanceRate);
                            }

                            if (grades.isEmpty()) {
                                stats.put("averageGrade", 0.0);
                            } else {
                                double averageGrade = grades.stream()
                                        .filter(g -> g.getScore() != null)
                                        .mapToDouble(Grade::getScore)
                                        .average()
                                        .orElse(0.0);
                                stats.put("averageGrade", averageGrade);
                            }
                            
                            stats.put("totalAssignments", grades.size());
                            return stats;
                        }
                ));

        // Overall statistics
        List<Attendance> allAttendances = courses.stream()
                .flatMap(course -> attendanceRepository.findByCourseId(course.getId()).stream())
                .collect(Collectors.toList());

        double overallAttendanceRate = allAttendances.isEmpty() ? 0.0 :
                allAttendances.stream()
                        .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT)
                        .count() / (double) allAttendances.size() * 100;

        List<Grade> allGrades = courses.stream()
                .flatMap(course -> gradeRepository.findByCourseId(course.getId()).stream())
                .collect(Collectors.toList());

        double overallAverageGrade = allGrades.isEmpty() ? 0.0 :
                allGrades.stream()
                        .filter(g -> g.getScore() != null)
                        .mapToDouble(Grade::getScore)
                        .average()
                        .orElse(0.0);

        analytics.put("courseStats", courseStats);
        analytics.put("overallAttendanceRate", overallAttendanceRate);
        analytics.put("overallAverageGrade", overallAverageGrade);
        analytics.put("totalCourses", courses.size());
        analytics.put("totalStudents", courses.stream()
                .mapToInt(course -> course.getEnrolledStudents().size())
                .sum());

        return analytics;
    }

    // Overall Analytics
    public Map<String, Object> getOverallAnalytics() {
        List<Course> courses = courseRepository.findAll();
        Map<String, Object> analytics = new HashMap<>();

        if (courses.isEmpty()) {
            analytics.put("overallStats", Collections.emptyMap());
            analytics.put("courseStats", Collections.emptyMap());
            return analytics;
        }

        // Overall statistics
        Map<String, Object> overallStats = new HashMap<>();
        overallStats.put("totalCourses", courses.size());
        overallStats.put("totalStudents", courses.stream()
                .mapToInt(course -> course.getEnrolledStudents().size())
                .sum());
        overallStats.put("totalTeachers", courses.stream()
                .map(Course::getTeacher)
                .filter(Objects::nonNull)
                .distinct()
                .count());
        overallStats.put("averageClassSize", courses.stream()
                .mapToInt(course -> course.getEnrolledStudents().size())
                .average()
                .orElse(0.0));

        // Course statistics
        Map<String, Map<String, Object>> courseStats = courses.stream()
                .collect(Collectors.toMap(
                        Course::getName,
                        course -> {
                            Map<String, Object> stats = new HashMap<>();
                            List<Attendance> attendances = attendanceRepository.findByCourseId(course.getId());
                            List<Grade> grades = gradeRepository.findByCourseId(course.getId());

                            stats.put("totalStudents", course.getEnrolledStudents().size());
                            
                            if (attendances.isEmpty()) {
                                stats.put("attendanceRate", 0.0);
                            } else {
                                double attendanceRate = attendances.stream()
                                        .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT)
                                        .count() / (double) attendances.size() * 100;
                                stats.put("attendanceRate", attendanceRate);
                            }

                            if (grades.isEmpty()) {
                                stats.put("averageGrade", 0.0);
                            } else {
                                double averageGrade = grades.stream()
                                        .filter(g -> g.getScore() != null)
                                        .mapToDouble(Grade::getScore)
                                        .average()
                                        .orElse(0.0);
                                stats.put("averageGrade", averageGrade);
                            }
                            
                            stats.put("totalAssignments", grades.size());
                            return stats;
                        }
                ));

        analytics.put("overallStats", overallStats);
        analytics.put("courseStats", courseStats);

        return analytics;
    }

    private String getGradeCategory(double score) {
        if (score >= 90) return "A";
        if (score >= 80) return "B";
        if (score >= 70) return "C";
        if (score >= 60) return "D";
        return "F";
    }
} 