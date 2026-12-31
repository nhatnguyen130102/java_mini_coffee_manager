package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.SidebarFunctionMapping;
import com.example.demo.viewModel.sidebarFunctionMappingVM.SidebarFunctionMappingCreateVM;
import com.example.demo.viewModel.sidebarFunctionMappingVM.SidebarFunctionMappingUpdateVM;
import com.example.demo.viewModel.sidebarFunctionMappingVM.SidebarFunctionMappingResponseVM;

@Mapper(componentModel = "spring")
public interface SidebarFunctionMappingMapper {

    @Mapping(target = "sysFunction", ignore = true)
    SidebarFunctionMapping toEntity(SidebarFunctionMappingCreateVM vm);

    @Mapping(target = "sysFunction", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(SidebarFunctionMappingUpdateVM vm, @MappingTarget SidebarFunctionMapping entity);

    @Mapping(target = "sysFunctionId", source = "sysFunction.id")
    SidebarFunctionMappingResponseVM toResponse(SidebarFunctionMapping entity);
}
