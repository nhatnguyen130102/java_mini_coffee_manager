package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.Product;
import com.example.demo.viewModel.productVM.ProductCreateVM;
import com.example.demo.viewModel.productVM.ProductUpdateVM;
import com.example.demo.viewModel.productVM.ProductResponseVM;

@Mapper(componentModel = "spring")
public interface ProductMapper {

    @Mapping(target = "category", ignore = true)
    Product toEntity(ProductCreateVM vm);

    @Mapping(target = "category", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(ProductUpdateVM vm, @MappingTarget Product entity);

    @Mapping(target = "categoryId", source = "category.id")
    ProductResponseVM toResponse(Product entity);
}
