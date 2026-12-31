package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.Order;
import com.example.demo.viewModel.orderVM.OrderCreateVM;
import com.example.demo.viewModel.orderVM.OrderUpdateVM;
import com.example.demo.viewModel.orderVM.OrderResponseVM;

@Mapper(componentModel = "spring")
public interface OrderMapper {

    @Mapping(target = "cashier", ignore = true)
    Order toEntity(OrderCreateVM vm);

    @Mapping(target = "cashier", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(OrderUpdateVM vm, @MappingTarget Order entity);

    @Mapping(target = "cashierId", source = "cashier.id")
    OrderResponseVM toResponse(Order entity);
}
