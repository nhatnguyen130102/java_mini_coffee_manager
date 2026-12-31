package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.Employee;
import com.example.demo.viewModel.employeeVM.EmployeeCreateVM;
import com.example.demo.viewModel.employeeVM.EmployeeUpdateVM;
import com.example.demo.viewModel.employeeVM.EmployeeResponseVM;

@Mapper(componentModel = "spring")
public interface EmployeeMapper {

    @Mapping(target = "user", ignore = true)
    @Mapping(target = "position", ignore = true)
    Employee toEntity(EmployeeCreateVM vm);

    @Mapping(target = "user", ignore = true)
    @Mapping(target = "position", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(EmployeeUpdateVM vm, @MappingTarget Employee entity);

    @Mapping(target = "userId", source = "user.id")
    @Mapping(target = "positionId", source = "position.id")
    EmployeeResponseVM toResponse(Employee entity);
}
