package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.ProductRecipe;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeCreateVM;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeUpdateVM;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeResponseVM;

@Mapper(componentModel = "spring")
public interface ProductRecipeMapper {

    @Mapping(target = "product", ignore = true)
    @Mapping(target = "ingredient", ignore = true)
    ProductRecipe toEntity(ProductRecipeCreateVM vm);

    @Mapping(target = "product", ignore = true)
    @Mapping(target = "ingredient", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(ProductRecipeUpdateVM vm, @MappingTarget ProductRecipe entity);

    @Mapping(target = "productId", source = "product.id")
    @Mapping(target = "ingredientId", source = "ingredient.id")
    ProductRecipeResponseVM toResponse(ProductRecipe entity);
}
