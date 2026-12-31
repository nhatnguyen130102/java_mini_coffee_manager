package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.Ingredient;
import com.example.demo.viewModel.ingredientVM.IngredientCreateVM;
import com.example.demo.viewModel.ingredientVM.IngredientUpdateVM;
import com.example.demo.viewModel.ingredientVM.IngredientResponseVM;

@Mapper(componentModel = "spring")
public interface IngredientMapper {

    @Mapping(target = "supplier", ignore = true)
    Ingredient toEntity(IngredientCreateVM vm);

    @Mapping(target = "supplier", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(IngredientUpdateVM vm, @MappingTarget Ingredient entity);

    @Mapping(target = "supplierId", source = "supplier.id")
    IngredientResponseVM toResponse(Ingredient entity);
}
