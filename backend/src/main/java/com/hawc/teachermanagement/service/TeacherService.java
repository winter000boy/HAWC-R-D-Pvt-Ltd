package com.hawc.teachermanagement.service;

import com.hawc.teachermanagement.entity.Teacher;
import com.hawc.teachermanagement.repository.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TeacherService {

    private final TeacherRepository teacherRepository;

    public List<Teacher> getAllTeachersWithUserDetails() {
        return teacherRepository.findAllWithUserDetails();
    }
}
