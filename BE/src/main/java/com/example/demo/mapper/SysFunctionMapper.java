package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.SysFunction;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionCreateVM;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionUpdateVM;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionResponseVM;

@Mapper(componentModel = "spring")
public interface SysFunctionMapper {

    SysFunction toEntity(SysFunctionCreateVM vm);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(SysFunctionUpdateVM vm, @MappingTarget SysFunction entity);

    SysFunctionResponseVM toResponse(SysFunction entity);
}
