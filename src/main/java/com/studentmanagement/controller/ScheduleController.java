package com.studentmanagement.controller;

import com.studentmanagement.dto.ScheduleDTO;
import com.studentmanagement.service.ScheduleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.DayOfWeek;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/schedules")
@RequiredArgsConstructor
public class ScheduleController {

    private final ScheduleService scheduleService;

    @GetMapping("/student/{studentId}/weekly")
    @PreAuthorize("hasAnyRole('STUDENT', 'TEACHER', 'ADMIN')")
    public ResponseEntity<List<ScheduleDTO>> getWeeklySchedule(@PathVariable Long studentId) {
        return ResponseEntity.ok(scheduleService.getWeeklySchedule(studentId));
    }

    @GetMapping("/student/{studentId}/day-wise")
    @PreAuthorize("hasAnyRole('STUDENT', 'TEACHER', 'ADMIN')")
    public ResponseEntity<Map<DayOfWeek, List<ScheduleDTO>>> getDayWiseSchedule(@PathVariable Long studentId) {
        return ResponseEntity.ok(scheduleService.getDayWiseSchedule(studentId));
    }

    @GetMapping("/teacher/{teacherId}")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<List<ScheduleDTO>> getTeacherSchedule(
            @PathVariable Long teacherId,
            @RequestParam DayOfWeek day) {
        return ResponseEntity.ok(scheduleService.getTeacherSchedule(teacherId, day));
    }

    @PostMapping("/course/{courseId}")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ScheduleDTO> createSchedule(
            @PathVariable Long courseId,
            @Valid @RequestBody ScheduleDTO scheduleDTO) {
        return ResponseEntity.ok(scheduleService.createSchedule(courseId, scheduleDTO));
    }

    @PutMapping("/{scheduleId}")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ScheduleDTO> updateSchedule(
            @PathVariable Long scheduleId,
            @Valid @RequestBody ScheduleDTO scheduleDTO) {
        return ResponseEntity.ok(scheduleService.updateSchedule(scheduleId, scheduleDTO));
    }

    @DeleteMapping("/{scheduleId}")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<Void> deleteSchedule(@PathVariable Long scheduleId) {
        scheduleService.deleteSchedule(scheduleId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/check-availability")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<Boolean> checkTimeSlotAvailability(
            @RequestParam Long courseId,
            @RequestParam DayOfWeek day,
            @RequestParam @DateTimeFormat(pattern = "HH:mm") LocalTime startTime,
            @RequestParam @DateTimeFormat(pattern = "HH:mm") LocalTime endTime) {
        return ResponseEntity.ok(scheduleService.isTimeSlotAvailable(courseId, day, startTime, endTime));
    }
} 