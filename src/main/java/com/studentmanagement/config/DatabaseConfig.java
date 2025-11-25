package com.studentmanagement.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.datasource.DriverManagerDataSource;
import org.springframework.orm.jpa.JpaTransactionManager;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.orm.jpa.vendor.HibernateJpaVendorAdapter;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.EnableTransactionManagement;

import javax.sql.DataSource;
import java.util.Properties;

@Slf4j
@Configuration
@EnableTransactionManagement
public class DatabaseConfig {

    @Value("${spring.datasource.url}")
    private String url;

    @Value("${spring.datasource.username}")
    private String username;

    @Value("${spring.datasource.password}")
    private String password;

    @Value("${spring.datasource.driver-class-name}")
    private String driverClassName;

    @Value("${spring.jpa.hibernate.ddl-auto}")
    private String hibernateDdlAuto;

    @Value("${spring.jpa.show-sql}")
    private String showSql;

    @Bean
    public DataSource dataSource() {
        log.info("Initializing database connection...");
        log.info("Database URL: {}", url);
        log.info("Database username: {}", username);
        
        try {
            DriverManagerDataSource dataSource = new DriverManagerDataSource();
            dataSource.setDriverClassName(driverClassName);
            dataSource.setUrl(url);
            dataSource.setUsername(username);
            dataSource.setPassword(password);
            
            // Test the connection
            log.info("Testing database connection...");
            dataSource.getConnection().close();
            log.info("Database connection successful");
            
            return dataSource;
        } catch (Exception e) {
            log.error("Failed to initialize database connection", e);
            throw new RuntimeException("Failed to initialize database connection", e);
        }
    }

    @Bean
    public LocalContainerEntityManagerFactoryBean entityManagerFactory() {
        log.info("Configuring entity manager factory...");
        try {
            LocalContainerEntityManagerFactoryBean em = new LocalContainerEntityManagerFactoryBean();
            em.setDataSource(dataSource());
            em.setPackagesToScan("com.studentmanagement.model");
            em.setJpaVendorAdapter(new HibernateJpaVendorAdapter());

            Properties properties = new Properties();
            properties.setProperty("hibernate.hbm2ddl.auto", hibernateDdlAuto);
            properties.setProperty("hibernate.show_sql", showSql);
            properties.setProperty("hibernate.format_sql", "true");
            properties.setProperty("hibernate.dialect", "org.hibernate.dialect.MySQL8Dialect");
            
            log.info("Hibernate DDL auto: {}", hibernateDdlAuto);
            log.info("Show SQL: {}", showSql);
            
            em.setJpaProperties(properties);
            log.info("Entity manager factory configured successfully");
            return em;
        } catch (Exception e) {
            log.error("Failed to configure entity manager factory", e);
            throw new RuntimeException("Failed to configure entity manager factory", e);
        }
    }

    @Bean
    public PlatformTransactionManager transactionManager() {
        log.info("Configuring transaction manager...");
        try {
            JpaTransactionManager transactionManager = new JpaTransactionManager();
            transactionManager.setEntityManagerFactory(entityManagerFactory().getObject());
            log.info("Transaction manager configured successfully");
            return transactionManager;
        } catch (Exception e) {
            log.error("Failed to configure transaction manager", e);
            throw new RuntimeException("Failed to configure transaction manager", e);
        }
    }
} 