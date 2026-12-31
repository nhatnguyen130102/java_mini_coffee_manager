package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.SysFile;
import com.example.demo.viewModel.sysFileVM.SysFileCreateVM;
import com.example.demo.viewModel.sysFileVM.SysFileUpdateVM;
import com.example.demo.viewModel.sysFileVM.SysFileResponseVM;

@Mapper(componentModel = "spring")
public interface SysFileMapper {

    SysFile toEntity(SysFileCreateVM vm);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(SysFileUpdateVM vm, @MappingTarget SysFile entity);

    SysFileResponseVM toResponse(SysFile entity);
}
