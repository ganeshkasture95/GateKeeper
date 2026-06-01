package com.botmakers.gatekeeper.mapper;

import com.botmakers.gatekeeper.dto.UserResponse;
import com.botmakers.gatekeeper.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(source = "role.roleName", target = "role")
    UserResponse toUserResponse(User user);
}
