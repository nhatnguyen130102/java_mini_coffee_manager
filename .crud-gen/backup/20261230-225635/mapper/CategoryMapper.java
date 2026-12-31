package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.Category;
import com.example.demo.viewModel.categoryVM.CategoryCreateVM;
import com.example.demo.viewModel.categoryVM.CategoryUpdateVM;
import com.example.demo.viewModel.categoryVM.CategoryResponseVM;

@Mapper(componentModel = "spring")
public interface CategoryMapper {

    @Mapping(target = "parent", ignore = true)
    Category toEntity(CategoryCreateVM vm);

    @Mapping(target = "parent", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(CategoryUpdateVM vm, @MappingTarget Category entity);

    @Mapping(target = "parentId", source = "parent.id")
    CategoryResponseVM toResponse(Category entity);
}
