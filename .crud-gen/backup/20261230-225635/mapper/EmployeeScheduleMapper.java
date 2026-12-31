package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.EmployeeSchedule;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleCreateVM;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleUpdateVM;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleResponseVM;

@Mapper(componentModel = "spring")
public interface EmployeeScheduleMapper {

    @Mapping(target = "employee", ignore = true)
    @Mapping(target = "workShift", ignore = true)
    EmployeeSchedule toEntity(EmployeeScheduleCreateVM vm);

    @Mapping(target = "employee", ignore = true)
    @Mapping(target = "workShift", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(EmployeeScheduleUpdateVM vm, @MappingTarget EmployeeSchedule entity);

    @Mapping(target = "employeeId", source = "employee.id")
    @Mapping(target = "workShiftId", source = "workShift.id")
    EmployeeScheduleResponseVM toResponse(EmployeeSchedule entity);
}
