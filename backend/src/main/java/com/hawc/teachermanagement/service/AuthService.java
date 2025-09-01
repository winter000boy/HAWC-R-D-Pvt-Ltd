package com.hawc.teachermanagement.service;

import com.hawc.teachermanagement.dto.AuthResponse;
import com.hawc.teachermanagement.dto.LoginRequest;
import com.hawc.teachermanagement.dto.RegisterRequest;
import com.hawc.teachermanagement.entity.AuthUser;
import com.hawc.teachermanagement.entity.Teacher;
import com.hawc.teachermanagement.repository.AuthUserRepository;
import com.hawc.teachermanagement.repository.TeacherRepository;
import com.hawc.teachermanagement.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthUserRepository userRepository;
    private final TeacherRepository teacherRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        var user = AuthUser.builder()
                .email(request.getEmail())
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        user = userRepository.save(user);

        var teacher = Teacher.builder()
                .user(user)
                .universityName(request.getUniversityName())
                .gender(request.getGender())
                .yearJoined(request.getYearJoined())
                .build();

        teacherRepository.save(teacher);

        var token = jwtUtil.generateToken(new org.springframework.security.core.userdetails.User(
                user.getEmail(),
                user.getPassword(),
                java.util.Collections.emptyList()
        ));

        return AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        var user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        var token = jwtUtil.generateToken(new org.springframework.security.core.userdetails.User(
                user.getEmail(),
                user.getPassword(),
                java.util.Collections.emptyList()
        ));

        return AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .build();
    }
}
