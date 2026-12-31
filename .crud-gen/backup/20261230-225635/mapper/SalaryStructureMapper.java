package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.SalaryStructure;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureCreateVM;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureUpdateVM;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureResponseVM;

@Mapper(componentModel = "spring")
public interface SalaryStructureMapper {

    @Mapping(target = "employee", ignore = true)
    SalaryStructure toEntity(SalaryStructureCreateVM vm);

    @Mapping(target = "employee", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(SalaryStructureUpdateVM vm, @MappingTarget SalaryStructure entity);

    @Mapping(target = "employeeId", source = "employee.id")
    SalaryStructureResponseVM toResponse(SalaryStructure entity);
}
