package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.WorkShift;
import com.example.demo.viewModel.workShiftVM.WorkShiftCreateVM;
import com.example.demo.viewModel.workShiftVM.WorkShiftUpdateVM;
import com.example.demo.viewModel.workShiftVM.WorkShiftResponseVM;

@Mapper(componentModel = "spring")
public interface WorkShiftMapper {

    WorkShift toEntity(WorkShiftCreateVM vm);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(WorkShiftUpdateVM vm, @MappingTarget WorkShift entity);

    WorkShiftResponseVM toResponse(WorkShift entity);
}
