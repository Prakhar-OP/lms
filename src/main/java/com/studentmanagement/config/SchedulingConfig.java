package com.studentmanagement.config;

import com.studentmanagement.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;

@Configuration
@EnableScheduling
@RequiredArgsConstructor
public class SchedulingConfig {

    private final NotificationService notificationService;

    // Run every day at 8:00 AM
    @Scheduled(cron = "0 0 8 * * ?")
    public void scheduleUpcomingClassNotifications() {
        notificationService.scheduleUpcomingClassNotifications();
    }

    // Run every day at 9:00 AM
    @Scheduled(cron = "0 0 9 * * ?")
    public void scheduleAssignmentDeadlineNotifications() {
        notificationService.scheduleAssignmentDeadlineNotifications();
    }

    // Run every day at 10:00 AM
    @Scheduled(cron = "0 0 10 * * ?")
    public void scheduleEventNotifications() {
        notificationService.scheduleEventNotifications();
    }
} 