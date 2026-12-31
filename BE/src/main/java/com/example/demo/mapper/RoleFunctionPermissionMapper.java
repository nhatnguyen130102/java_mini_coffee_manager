package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.RoleFunctionPermission;
import com.example.demo.viewModel.roleFunctionPermissionVM.RoleFunctionPermissionCreateVM;
import com.example.demo.viewModel.roleFunctionPermissionVM.RoleFunctionPermissionUpdateVM;
import com.example.demo.viewModel.roleFunctionPermissionVM.RoleFunctionPermissionResponseVM;

@Mapper(componentModel = "spring")
public interface RoleFunctionPermissionMapper {

    @Mapping(target = "role", ignore = true)
    @Mapping(target = "sysFunction", ignore = true)
    RoleFunctionPermission toEntity(RoleFunctionPermissionCreateVM vm);

    @Mapping(target = "role", ignore = true)
    @Mapping(target = "sysFunction", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(RoleFunctionPermissionUpdateVM vm, @MappingTarget RoleFunctionPermission entity);

    @Mapping(target = "roleId", source = "role.id")
    @Mapping(target = "sysFunctionId", source = "sysFunction.id")
    RoleFunctionPermissionResponseVM toResponse(RoleFunctionPermission entity);
}
