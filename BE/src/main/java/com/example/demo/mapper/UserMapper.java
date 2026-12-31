package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import com.example.demo.entity.User;
import com.example.demo.viewModel.authVM.*;
import com.example.demo.viewModel.userVM.*;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "roleName", source = "role.name")
    @Mapping(target = "permissions", source = "role.permissions")
    UserResponse toResponseAuth(User user);

    // Entity -> Response
    @Mapping(target = "roleName", source = "role.name")
    @Mapping(target = "permissions", source = "role.permissions")
    @Mapping(target = "roleId", source = "role.id")
    UserResponseVM toResponse(User user);

    // Entity -> GetAll

    // CreateRequest -> Entity
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "username", source = "username")
    @Mapping(target = "email", source = "email")
    @Mapping(target = "password", source = "password")
    @Mapping(target = "phoneNumber", source = "phoneNumber")
    @Mapping(target = "fullName", source = "fullName")
    @Mapping(target = "address", source = "address")
    User toEntity(UserCreateRequest request);

    // Entity -> UserCreateVM
    @Mapping(target = "roleId", source = "role.id")
    UserCreateVM toUserCreateVM(User request);

    // RegisterRequest -> Entity
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "username", source = "username")
    @Mapping(target = "email", source = "email")
    @Mapping(target = "phoneNumber", source = "phoneNumber")
    @Mapping(target = "fullName", source = "fullName")
    @Mapping(target = "address", source = "address")
    User toEntity(RegisterRequest request);

    // CreateVM -> Entity
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "code", ignore = true)
    @Mapping(target = "active", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "createdBy", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "updatedBy", ignore = true)
    @Mapping(target = "role", ignore = true)
    @Mapping(target = "status", ignore = true)
    User toEntity(UserCreateVM vm);

    // UpdateVM -> Entity
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "code", ignore = true)
    @Mapping(target = "username", ignore = true)
    @Mapping(target = "password", ignore = true)
    @Mapping(target = "active", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "createdBy", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "updatedBy", ignore = true)
    @Mapping(target = "role", ignore = true)
    void updateEntity(
            UserUpdateVM vm,
            @MappingTarget User entity);

    @Mapping(target = "dateOfBirth", ignore = true)
    UserCreateVM toVM(UserCreateRequest request);
}