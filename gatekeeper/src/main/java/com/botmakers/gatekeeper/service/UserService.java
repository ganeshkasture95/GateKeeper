package com.botmakers.gatekeeper.service;

import com.botmakers.gatekeeper.dto.UserResponse;
import com.botmakers.gatekeeper.entity.User;
import com.botmakers.gatekeeper.mapper.UserMapper;
import com.botmakers.gatekeeper.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    public UserResponse getCurrentUserProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
        return userMapper.toUserResponse(user);
    }
}
