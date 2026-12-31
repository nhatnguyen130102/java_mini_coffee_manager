package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.Payroll;
import com.example.demo.viewModel.payrollVM.PayrollCreateVM;
import com.example.demo.viewModel.payrollVM.PayrollUpdateVM;
import com.example.demo.viewModel.payrollVM.PayrollResponseVM;

@Mapper(componentModel = "spring")
public interface PayrollMapper {

    @Mapping(target = "approvedBy", ignore = true)
    Payroll toEntity(PayrollCreateVM vm);

    @Mapping(target = "approvedBy", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(PayrollUpdateVM vm, @MappingTarget Payroll entity);

    @Mapping(target = "approvedById", source = "approvedBy.id")
    PayrollResponseVM toResponse(Payroll entity);
}
