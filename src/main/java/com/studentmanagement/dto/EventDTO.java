package com.studentmanagement.dto;

import com.studentmanagement.model.Event;
import lombok.Data;
import lombok.Builder;

import java.util.Set;
import java.util.stream.Collectors;

@Data
@Builder
public class EventDTO {
    private Long id;
    private String title;
    private String description;
    private String startTime;
    private String endTime;
    private String location;
    private String courseCode;
    private String courseName;
    private Set<Long> participantIds;
    private int participantCount;
    private Event.EventType type;
    private String attachmentUrl;
    private String createdByName;
    private boolean isInterested;

    public static EventDTO fromEntity(Event event) {
        return EventDTO.builder()
                .id(event.getId())
                .title(event.getTitle())
                .description(event.getDescription())
                .startTime(event.getStartTime().toString())
                .endTime(event.getEndTime().toString())
                .location(event.getLocation())
                .courseCode(event.getCourse() != null ? event.getCourse().getCourseCode() : null)
                .courseName(event.getCourse() != null ? event.getCourse().getName() : null)
                .participantIds(event.getParticipants().stream()
                        .map(participant -> participant.getId())
                        .collect(Collectors.toSet()))
                .participantCount(event.getParticipants().size())
                .type(event.getType())
                .attachmentUrl(event.getAttachmentUrl())
                .createdByName(event.getCreatedBy() != null ? 
                        event.getCreatedBy().getFirstName() + " " + event.getCreatedBy().getLastName() : null)
                .build();
    }
} 