package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.OrderItem;
import com.example.demo.viewModel.orderItemVM.OrderItemCreateVM;
import com.example.demo.viewModel.orderItemVM.OrderItemUpdateVM;
import com.example.demo.viewModel.orderItemVM.OrderItemResponseVM;

@Mapper(componentModel = "spring")
public interface OrderItemMapper {

    @Mapping(target = "order", ignore = true)
    @Mapping(target = "product", ignore = true)
    OrderItem toEntity(OrderItemCreateVM vm);

    @Mapping(target = "order", ignore = true)
    @Mapping(target = "product", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(OrderItemUpdateVM vm, @MappingTarget OrderItem entity);

    @Mapping(target = "orderId", source = "order.id")
    @Mapping(target = "productId", source = "product.id")
    OrderItemResponseVM toResponse(OrderItem entity);
}
