package com.botmakers.gatekeeper.config;

import com.botmakers.gatekeeper.entity.Role;
import com.botmakers.gatekeeper.entity.RoleName;
import com.botmakers.gatekeeper.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;

    @Override
    public void run(String... args) {
        for (RoleName roleName : RoleName.values()) {
            roleRepository.findByRoleName(roleName).orElseGet(() -> {
                Role role = Role.builder().roleName(roleName).build();
                return roleRepository.save(role);
            });
        }
    }
}
