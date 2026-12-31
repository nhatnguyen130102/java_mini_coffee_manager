package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.Payment;
import com.example.demo.viewModel.paymentVM.PaymentCreateVM;
import com.example.demo.viewModel.paymentVM.PaymentUpdateVM;
import com.example.demo.viewModel.paymentVM.PaymentResponseVM;

@Mapper(componentModel = "spring")
public interface PaymentMapper {

    @Mapping(target = "order", ignore = true)
    Payment toEntity(PaymentCreateVM vm);

    @Mapping(target = "order", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(PaymentUpdateVM vm, @MappingTarget Payment entity);

    @Mapping(target = "orderId", source = "order.id")
    PaymentResponseVM toResponse(Payment entity);
}
