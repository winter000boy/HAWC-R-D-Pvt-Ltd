package com.hawc.teachermanagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class TeacherManagementApplication {
    public static void main(String[] args) {
        SpringApplication.run(TeacherManagementApplication.class, args);
    }
}
