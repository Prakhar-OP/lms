package com.studentmanagement.service;

import com.studentmanagement.model.Event;
import com.studentmanagement.model.Schedule;
import com.studentmanagement.model.User;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class NotificationService {

    private final JavaMailSender mailSender;
    private final TemplateEngine templateEngine;
    private static final DateTimeFormatter DATE_TIME_FORMATTER = DateTimeFormatter.ofPattern("MMM dd, yyyy h:mm a");

    @Async
    public void sendUpcomingClassNotification(Schedule schedule, List<User> students) {
        String subject = "Upcoming Class Reminder";
        String template = "upcoming-class";
        Context context = new Context();
        context.setVariable("courseName", schedule.getCourse().getName());
        context.setVariable("startTime", schedule.getStartTime().format(DateTimeFormatter.ofPattern("h:mm a")));
        context.setVariable("endTime", schedule.getEndTime().format(DateTimeFormatter.ofPattern("h:mm a")));
        context.setVariable("room", schedule.getRoom());
        context.setVariable("day", schedule.getDayOfWeek().toString());

        String content = templateEngine.process(template, context);
        sendEmailToUsers(students, subject, content);
    }

    @Async
    public void sendAssignmentDeadlineNotification(Event assignment, List<User> students) {
        String subject = "Assignment Deadline Reminder";
        String template = "assignment-deadline";
        Context context = new Context();
        context.setVariable("assignmentTitle", assignment.getTitle());
        context.setVariable("deadline", assignment.getEndTime().format(DATE_TIME_FORMATTER));
        context.setVariable("courseName", assignment.getCourse().getName());

        String content = templateEngine.process(template, context);
        sendEmailToUsers(students, subject, content);
    }

    @Async
    public void sendEventNotification(Event event, List<User> participants) {
        String subject = "Event Reminder: " + event.getTitle();
        String template = "event-reminder";
        Context context = new Context();
        context.setVariable("eventTitle", event.getTitle());
        context.setVariable("startTime", event.getStartTime().format(DATE_TIME_FORMATTER));
        context.setVariable("endTime", event.getEndTime().format(DATE_TIME_FORMATTER));
        context.setVariable("location", event.getLocation());
        context.setVariable("description", event.getDescription());

        String content = templateEngine.process(template, context);
        sendEmailToUsers(participants, subject, content);
    }

    private void sendEmailToUsers(List<User> users, String subject, String content) {
        for (User user : users) {
            try {
                MimeMessage message = mailSender.createMimeMessage();
                MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
                
                helper.setTo(user.getEmail());
                helper.setSubject(subject);
                helper.setText(content, true);
                
                mailSender.send(message);
                log.info("Notification email sent to: {}", user.getEmail());
            } catch (MessagingException e) {
                log.error("Failed to send notification email to: {}", user.getEmail(), e);
            }
        }
    }

    // Method to schedule notifications for upcoming classes
    public void scheduleUpcomingClassNotifications() {
        // This would be called by a scheduled task
        // Implementation would query the database for upcoming classes
        // and send notifications to enrolled students
    }

    // Method to schedule notifications for assignment deadlines
    public void scheduleAssignmentDeadlineNotifications() {
        // This would be called by a scheduled task
        // Implementation would query the database for upcoming deadlines
        // and send notifications to enrolled students
    }

    // Method to schedule notifications for events
    public void scheduleEventNotifications() {
        // This would be called by a scheduled task
        // Implementation would query the database for upcoming events
        // and send notifications to registered participants
    }
} 