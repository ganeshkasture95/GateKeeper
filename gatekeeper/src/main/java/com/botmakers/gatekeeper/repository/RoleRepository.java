package com.botmakers.gatekeeper.repository;

import com.botmakers.gatekeeper.entity.Role;
import com.botmakers.gatekeeper.entity.RoleName;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role, Long> {

    Optional<Role> findByRoleName(RoleName roleName);
}
