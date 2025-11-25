package com.studentmanagement.repository;

import com.studentmanagement.model.Event;
import com.studentmanagement.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
    @Query("SELECT e FROM Event e WHERE e.startTime BETWEEN ?1 AND ?2")
    List<Event> findByDateRange(LocalDateTime start, LocalDateTime end);

    @Query("SELECT e FROM Event e WHERE e.course.id = ?1 AND e.startTime BETWEEN ?2 AND ?3")
    List<Event> findByCourseIdAndDateRange(Long courseId, LocalDateTime start, LocalDateTime end);

    @Query("SELECT e FROM Event e JOIN e.participants p WHERE p.id = ?1 AND e.startTime BETWEEN ?2 AND ?3")
    List<Event> findByParticipantIdAndDateRange(Long userId, LocalDateTime start, LocalDateTime end);

    @Query("SELECT e FROM Event e WHERE e.type = ?1 AND e.startTime BETWEEN ?2 AND ?3")
    List<Event> findByTypeAndDateRange(Event.EventType type, LocalDateTime start, LocalDateTime end);

    @Query("SELECT e FROM Event e WHERE e.createdBy = ?1")
    List<Event> findByCreator(User creator);

    @Query("SELECT e FROM Event e WHERE e.title LIKE %?1% OR e.description LIKE %?1%")
    List<Event> searchEvents(String searchTerm);
} 