
package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import com.example.demo.entity.Role;
import com.example.demo.viewModel.roleVM.RoleCreateVM;
import com.example.demo.viewModel.roleVM.RoleResponseVM;
import com.example.demo.viewModel.roleVM.RoleUpdateVM;

@Mapper(componentModel = "spring")
public interface RoleMapper {

        // CreateVM -> Entity
        @Mapping(target = "id", ignore = true)
        @Mapping(target = "code", ignore = true)
        @Mapping(target = "active", ignore = true)
        @Mapping(target = "createdAt", ignore = true)
        @Mapping(target = "createdBy", ignore = true)
        @Mapping(target = "updatedAt", ignore = true)
        @Mapping(target = "updatedBy", ignore = true)
        Role toEntity(RoleCreateVM vm);

        // UpdateVM -> Entity
        @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
        @Mapping(target = "id", ignore = true)
        @Mapping(target = "code", ignore = true)
        @Mapping(target = "active", ignore = true)
        @Mapping(target = "createdAt", ignore = true)
        @Mapping(target = "createdBy", ignore = true)
        @Mapping(target = "updatedAt", ignore = true)
        @Mapping(target = "updatedBy", ignore = true)
        @Mapping(target = "permissions", ignore = true)
        void updateEntity(
                        RoleUpdateVM vm,
                        @MappingTarget Role entity);

        // Entity -> ResponseVM
        RoleResponseVM toResponse(Role entity);
}
