package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.Supplier;
import com.example.demo.viewModel.supplierVM.SupplierCreateVM;
import com.example.demo.viewModel.supplierVM.SupplierUpdateVM;
import com.example.demo.viewModel.supplierVM.SupplierResponseVM;

@Mapper(componentModel = "spring")
public interface SupplierMapper {

    Supplier toEntity(SupplierCreateVM vm);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(SupplierUpdateVM vm, @MappingTarget Supplier entity);

    SupplierResponseVM toResponse(Supplier entity);
}
