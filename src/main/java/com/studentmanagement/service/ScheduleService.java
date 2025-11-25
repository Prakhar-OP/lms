package com.studentmanagement.service;

import com.studentmanagement.dto.ScheduleDTO;
import com.studentmanagement.model.Course;
import com.studentmanagement.model.Schedule;
import com.studentmanagement.repository.CourseRepository;
import com.studentmanagement.repository.ScheduleRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ScheduleService {

    private final ScheduleRepository scheduleRepository;
    private final CourseRepository courseRepository;

    public List<ScheduleDTO> getWeeklySchedule(Long studentId) {
        List<Schedule> schedules = scheduleRepository.findByStudentIdAndDayOfWeek(studentId, DayOfWeek.MONDAY);
        return schedules.stream()
                .map(ScheduleDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public Map<DayOfWeek, List<ScheduleDTO>> getDayWiseSchedule(Long studentId) {
        return Arrays.stream(DayOfWeek.values())
                .collect(Collectors.toMap(
                    day -> day,
                    day -> scheduleRepository.findByStudentIdAndDayOfWeek(studentId, day)
                            .stream()
                            .map(ScheduleDTO::fromEntity)
                            .collect(Collectors.toList())
                ));
    }

    public List<ScheduleDTO> getTeacherSchedule(Long teacherId, DayOfWeek day) {
        return scheduleRepository.findByTeacherIdAndDayOfWeek(teacherId, day)
                .stream()
                .map(ScheduleDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public ScheduleDTO createSchedule(Long courseId, ScheduleDTO scheduleDTO) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new EntityNotFoundException("Course not found"));

        Schedule schedule = Schedule.builder()
                .course(course)
                .dayOfWeek(scheduleDTO.getDayOfWeek())
                .startTime(LocalTime.parse(scheduleDTO.getStartTime(), 
                        DateTimeFormatter.ofPattern("h:mm a")))
                .endTime(LocalTime.parse(scheduleDTO.getEndTime(), 
                        DateTimeFormatter.ofPattern("h:mm a")))
                .room(scheduleDTO.getRoom())
                .notes(scheduleDTO.getNotes())
                .build();

        Schedule savedSchedule = scheduleRepository.save(schedule);
        return ScheduleDTO.fromEntity(savedSchedule);
    }

    @Transactional
    public ScheduleDTO updateSchedule(Long scheduleId, ScheduleDTO scheduleDTO) {
        Schedule schedule = scheduleRepository.findById(scheduleId)
                .orElseThrow(() -> new EntityNotFoundException("Schedule not found"));

        schedule.setDayOfWeek(scheduleDTO.getDayOfWeek());
        schedule.setStartTime(LocalTime.parse(scheduleDTO.getStartTime(), 
                DateTimeFormatter.ofPattern("h:mm a")));
        schedule.setEndTime(LocalTime.parse(scheduleDTO.getEndTime(), 
                DateTimeFormatter.ofPattern("h:mm a")));
        schedule.setRoom(scheduleDTO.getRoom());
        schedule.setNotes(scheduleDTO.getNotes());

        Schedule updatedSchedule = scheduleRepository.save(schedule);
        return ScheduleDTO.fromEntity(updatedSchedule);
    }

    @Transactional
    public void deleteSchedule(Long scheduleId) {
        if (!scheduleRepository.existsById(scheduleId)) {
            throw new EntityNotFoundException("Schedule not found");
        }
        scheduleRepository.deleteById(scheduleId);
    }

    public boolean isTimeSlotAvailable(Long courseId, DayOfWeek day, LocalTime startTime, LocalTime endTime) {
        List<Schedule> existingSchedules = scheduleRepository.findByCourseIdAndDayOfWeek(courseId, day);
        return existingSchedules.stream()
                .noneMatch(schedule -> 
                    (startTime.isBefore(schedule.getEndTime()) && endTime.isAfter(schedule.getStartTime())));
    }
} 