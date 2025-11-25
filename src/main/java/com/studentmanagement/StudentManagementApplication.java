package com.studentmanagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.boot.context.event.ApplicationStartedEvent;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.ApplicationListener;
import org.springframework.boot.context.event.ApplicationStartingEvent;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@SpringBootApplication
public class StudentManagementApplication {

    public static void main(String[] args) {
        log.info("Starting Student Management Application...");
        try {
            SpringApplication app = new SpringApplication(StudentManagementApplication.class);
            app.addListeners((ApplicationListener<ApplicationStartingEvent>) event -> 
                log.info("Application starting event received"));
            app.run(args);
            log.info("Application started successfully!");
        } catch (Exception e) {
            log.error("Application failed to start", e);
            throw e;
        }
    }

    @EventListener
    public void onApplicationEvent(ApplicationStartedEvent event) {
        log.info("Application started event received");
    }

    @EventListener
    public void onApplicationEvent(ApplicationReadyEvent event) {
        log.info("Application ready event received - Application is ready to serve requests");
    }

    @EventListener
    public void onApplicationEvent(ContextRefreshedEvent event) {
        log.info("Application context refreshed - All beans are initialized");
        log.info("Active profiles: {}", String.join(", ", event.getApplicationContext().getEnvironment().getActiveProfiles()));
        log.info("Database URL: {}", event.getApplicationContext().getEnvironment().getProperty("spring.datasource.url"));
        log.info("Server port: {}", event.getApplicationContext().getEnvironment().getProperty("server.port"));
    }
} 