package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.InventoryTransaction;
import com.example.demo.viewModel.inventoryTransactionVM.InventoryTransactionCreateVM;
import com.example.demo.viewModel.inventoryTransactionVM.InventoryTransactionUpdateVM;
import com.example.demo.viewModel.inventoryTransactionVM.InventoryTransactionResponseVM;

@Mapper(componentModel = "spring")
public interface InventoryTransactionMapper {

    @Mapping(target = "ingredient", ignore = true)
    @Mapping(target = "supplier", ignore = true)
    @Mapping(target = "performedBy", ignore = true)
    InventoryTransaction toEntity(InventoryTransactionCreateVM vm);

    @Mapping(target = "ingredient", ignore = true)
    @Mapping(target = "supplier", ignore = true)
    @Mapping(target = "performedBy", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(InventoryTransactionUpdateVM vm, @MappingTarget InventoryTransaction entity);

    @Mapping(target = "ingredientId", source = "ingredient.id")
    @Mapping(target = "supplierId", source = "supplier.id")
    @Mapping(target = "performedById", source = "performedBy.id")
    InventoryTransactionResponseVM toResponse(InventoryTransaction entity);
}
