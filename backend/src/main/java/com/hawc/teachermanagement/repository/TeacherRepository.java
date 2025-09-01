package com.hawc.teachermanagement.repository;

import com.hawc.teachermanagement.entity.Teacher;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface TeacherRepository extends JpaRepository<Teacher, Long> {
    @Query("SELECT t FROM Teacher t JOIN FETCH t.user")
    List<Teacher> findAllWithUserDetails();
}
