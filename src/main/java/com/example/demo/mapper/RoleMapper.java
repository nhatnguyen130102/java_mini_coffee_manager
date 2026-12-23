package com.example.demo.mapper;

import org.mapstruct.Mapper;

import com.example.demo.entity.Role;
import com.example.demo.viewModel.roleVM.RoleResponse;

@Mapper(componentModel = "spring")
public interface RoleMapper {
        RoleResponse toResponse(Role role);
}
