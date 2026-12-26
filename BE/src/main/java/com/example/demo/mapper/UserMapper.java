package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import com.example.demo.entity.User;
import com.example.demo.viewModel.authVM.*;
import com.example.demo.viewModel.userVM.*;

@Mapper(componentModel = "spring")
public interface UserMapper {

    // Entity -> Response
    @Mapping(target = "roleName", source = "role.name")
    @Mapping(target = "permissions", source = "role.permissions")
    UserResponse toResponse(User user);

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
    
    // RegisterRequest -> Entity
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "username", source = "username")
    @Mapping(target = "email", source = "email")
    @Mapping(target = "phoneNumber", source = "phoneNumber")
    @Mapping(target = "fullName", source = "fullName")
    @Mapping(target = "address", source = "address")
    User toEntity(RegisterRequest request);
}