package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.EmployeeReward;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardCreateVM;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardUpdateVM;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardResponseVM;

@Mapper(componentModel = "spring")
public interface EmployeeRewardMapper {

    @Mapping(target = "employee", ignore = true)
    EmployeeReward toEntity(EmployeeRewardCreateVM vm);

    @Mapping(target = "employee", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(EmployeeRewardUpdateVM vm, @MappingTarget EmployeeReward entity);

    @Mapping(target = "employeeId", source = "employee.id")
    EmployeeRewardResponseVM toResponse(EmployeeReward entity);
}
