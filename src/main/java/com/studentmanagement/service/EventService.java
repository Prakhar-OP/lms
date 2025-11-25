package com.studentmanagement.service;

import com.studentmanagement.dto.EventDTO;
import com.studentmanagement.model.Event;
import com.studentmanagement.model.User;
import com.studentmanagement.repository.EventRepository;
import com.studentmanagement.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private static final DateTimeFormatter DATE_TIME_FORMATTER = 
        DateTimeFormatter.ofPattern("MMM dd, yyyy h:mm a");

    public List<EventDTO> getUpcomingEvents() {
        LocalDateTime now = LocalDateTime.now();
        return eventRepository.findByDateRange(now, now.plusMonths(1))
                .stream()
                .map(EventDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<EventDTO> getEventsByDateRange(LocalDateTime start, LocalDateTime end) {
        return eventRepository.findByDateRange(start, end)
                .stream()
                .map(EventDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<EventDTO> getEventsByType(Event.EventType type, LocalDateTime start, LocalDateTime end) {
        return eventRepository.findByTypeAndDateRange(type, start, end)
                .stream()
                .map(EventDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<EventDTO> getStudentEvents(Long studentId, LocalDateTime start, LocalDateTime end) {
        return eventRepository.findByParticipantIdAndDateRange(studentId, start, end)
                .stream()
                .map(EventDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public EventDTO createEvent(EventDTO eventDTO, Long creatorId) {
        User creator = userRepository.findById(creatorId)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));

        Event event = Event.builder()
                .title(eventDTO.getTitle())
                .description(eventDTO.getDescription())
                .startTime(LocalDateTime.parse(eventDTO.getStartTime(), DATE_TIME_FORMATTER))
                .endTime(LocalDateTime.parse(eventDTO.getEndTime(), DATE_TIME_FORMATTER))
                .location(eventDTO.getLocation())
                .type(eventDTO.getType())
                .attachmentUrl(eventDTO.getAttachmentUrl())
                .createdBy(creator)
                .build();

        Event savedEvent = eventRepository.save(event);
        return EventDTO.fromEntity(savedEvent);
    }

    @Transactional
    public EventDTO updateEvent(Long eventId, EventDTO eventDTO) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EntityNotFoundException("Event not found"));

        event.setTitle(eventDTO.getTitle());
        event.setDescription(eventDTO.getDescription());
        event.setStartTime(LocalDateTime.parse(eventDTO.getStartTime(), DATE_TIME_FORMATTER));
        event.setEndTime(LocalDateTime.parse(eventDTO.getEndTime(), DATE_TIME_FORMATTER));
        event.setLocation(eventDTO.getLocation());
        event.setType(eventDTO.getType());
        event.setAttachmentUrl(eventDTO.getAttachmentUrl());

        Event updatedEvent = eventRepository.save(event);
        return EventDTO.fromEntity(updatedEvent);
    }

    @Transactional
    public void deleteEvent(Long eventId) {
        if (!eventRepository.existsById(eventId)) {
            throw new EntityNotFoundException("Event not found");
        }
        eventRepository.deleteById(eventId);
    }

    @Transactional
    public EventDTO registerForEvent(Long eventId, Long userId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EntityNotFoundException("Event not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));

        event.getParticipants().add(user);
        Event updatedEvent = eventRepository.save(event);
        return EventDTO.fromEntity(updatedEvent);
    }

    @Transactional
    public EventDTO unregisterFromEvent(Long eventId, Long userId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EntityNotFoundException("Event not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));

        event.getParticipants().remove(user);
        Event updatedEvent = eventRepository.save(event);
        return EventDTO.fromEntity(updatedEvent);
    }

    public List<EventDTO> searchEvents(String searchTerm) {
        return eventRepository.searchEvents(searchTerm)
                .stream()
                .map(EventDTO::fromEntity)
                .collect(Collectors.toList());
    }
} 