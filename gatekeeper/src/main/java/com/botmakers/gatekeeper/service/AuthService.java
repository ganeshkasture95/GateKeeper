package com.botmakers.gatekeeper.service;

import com.botmakers.gatekeeper.dto.AuthResponse;
import com.botmakers.gatekeeper.dto.LoginRequest;
import com.botmakers.gatekeeper.dto.RegisterRequest;
import com.botmakers.gatekeeper.entity.Role;
import com.botmakers.gatekeeper.entity.User;
import com.botmakers.gatekeeper.repository.RoleRepository;
import com.botmakers.gatekeeper.repository.UserRepository;
import com.botmakers.gatekeeper.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public void register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new com.botmakers.gatekeeper.exception.EmailAlreadyExistsException(
                    "Email already registered: " + request.getEmail());
        }

        Role role = roleRepository.findByRoleName(request.getRole())
                .orElseThrow(() -> new IllegalArgumentException("Role not found: " + request.getRole()));

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(role)
                .build();

        userRepository.save(user);
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalStateException("User not found after authentication"));

        UserDetails userDetails = org.springframework.security.core.userdetails.User.builder()
                .username(user.getEmail())
                .password(user.getPassword())
                .authorities("ROLE_" + user.getRole().getRoleName().name())
                .build();

        String token = jwtService.generateToken(userDetails,
                Map.of("role", user.getRole().getRoleName().name(),
                       "name", user.getName()));

        return AuthResponse.builder()
                .token(token)
                .role(user.getRole().getRoleName())
                .name(user.getName())
                .build();
    }
}
