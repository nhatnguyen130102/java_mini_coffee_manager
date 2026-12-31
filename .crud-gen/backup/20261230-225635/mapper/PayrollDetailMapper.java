package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.PayrollDetail;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailCreateVM;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailUpdateVM;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailResponseVM;

@Mapper(componentModel = "spring")
public interface PayrollDetailMapper {

    @Mapping(target = "payroll", ignore = true)
    @Mapping(target = "employee", ignore = true)
    PayrollDetail toEntity(PayrollDetailCreateVM vm);

    @Mapping(target = "payroll", ignore = true)
    @Mapping(target = "employee", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(PayrollDetailUpdateVM vm, @MappingTarget PayrollDetail entity);

    @Mapping(target = "payrollId", source = "payroll.id")
    @Mapping(target = "employeeId", source = "employee.id")
    PayrollDetailResponseVM toResponse(PayrollDetail entity);
}
