package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.EmployeeViolation;
import com.example.demo.viewModel.employeeViolationVM.EmployeeViolationCreateVM;
import com.example.demo.viewModel.employeeViolationVM.EmployeeViolationUpdateVM;
import com.example.demo.viewModel.employeeViolationVM.EmployeeViolationResponseVM;

@Mapper(componentModel = "spring")
public interface EmployeeViolationMapper {

    @Mapping(target = "employee", ignore = true)
    EmployeeViolation toEntity(EmployeeViolationCreateVM vm);

    @Mapping(target = "employee", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(EmployeeViolationUpdateVM vm, @MappingTarget EmployeeViolation entity);

    @Mapping(target = "employeeId", source = "employee.id")
    EmployeeViolationResponseVM toResponse(EmployeeViolation entity);
}
