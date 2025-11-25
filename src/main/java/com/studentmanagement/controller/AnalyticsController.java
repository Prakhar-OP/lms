package com.studentmanagement.controller;

import com.studentmanagement.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/student/{studentId}/attendance")
    @PreAuthorize("hasAnyRole('STUDENT', 'TEACHER', 'ADMIN')")
    public ResponseEntity<Map<String, Object>> getStudentAttendanceAnalytics(@PathVariable Long studentId) {
        return ResponseEntity.ok(analyticsService.getStudentAttendanceAnalytics(studentId));
    }

    @GetMapping("/student/{studentId}/performance")
    @PreAuthorize("hasAnyRole('STUDENT', 'TEACHER', 'ADMIN')")
    public ResponseEntity<Map<String, Object>> getStudentPerformanceAnalytics(@PathVariable Long studentId) {
        return ResponseEntity.ok(analyticsService.getStudentPerformanceAnalytics(studentId));
    }

    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<Map<String, Object>> getCourseAnalytics(@PathVariable Long courseId) {
        return ResponseEntity.ok(analyticsService.getCourseAnalytics(courseId));
    }

    @GetMapping("/student/{studentId}/report")
    @PreAuthorize("hasAnyRole('STUDENT', 'TEACHER', 'ADMIN')")
    public ResponseEntity<Map<String, Object>> generateProgressReport(@PathVariable Long studentId) {
        return ResponseEntity.ok(analyticsService.generateProgressReport(studentId));
    }
} 