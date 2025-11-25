package com.studentmanagement.dto;

import com.studentmanagement.model.Schedule;
import lombok.Data;
import lombok.Builder;

import java.time.DayOfWeek;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

@Data
@Builder
public class ScheduleDTO {
    private Long id;
    private String courseCode;
    private String courseName;
    private String teacherName;
    private DayOfWeek dayOfWeek;
    private String startTime;
    private String endTime;
    private String room;
    private String notes;

    private static final DateTimeFormatter TIME_FORMATTER = DateTimeFormatter.ofPattern("h:mm a");

    public static ScheduleDTO fromEntity(Schedule schedule) {
        return ScheduleDTO.builder()
                .id(schedule.getId())
                .courseCode(schedule.getCourse().getCourseCode())
                .courseName(schedule.getCourse().getName())
                .teacherName(schedule.getCourse().getTeacher().getFirstName() + " " + 
                           schedule.getCourse().getTeacher().getLastName())
                .dayOfWeek(schedule.getDayOfWeek())
                .startTime(schedule.getStartTime().format(TIME_FORMATTER))
                .endTime(schedule.getEndTime().format(TIME_FORMATTER))
                .room(schedule.getRoom())
                .notes(schedule.getNotes())
                .build();
    }
} 