package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.OrderItem;
import com.example.demo.repository.OrderItemRepository;
import com.example.demo.service.iService.IOrderItemService;
import com.example.demo.viewModel.orderItemVM.OrderItemFilter;

@Service
public class OrderItemService extends BaseService<OrderItem, OrderItemFilter, OrderItemRepository>
        implements IOrderItemService {

    public OrderItemService(OrderItemRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.ORDER_ITEM;
    }

    @Override
    protected Specification<OrderItem> buildCustomSpec(OrderItemFilter filter) {
        Specification<OrderItem> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getOrderId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("order").get("id"), filter.getOrderId()));
        }

        if (filter.getProductId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("product").get("id"), filter.getProductId()));
        }

        if (filter.getMinQuantity() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("quantity"), filter.getMinQuantity()));
        }

        if (filter.getMaxQuantity() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("quantity"), filter.getMaxQuantity()));
        }

        if (filter.getMinUnitPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("unitPrice"), filter.getMinUnitPrice()));
        }

        if (filter.getMaxUnitPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("unitPrice"), filter.getMaxUnitPrice()));
        }

        if (filter.getMinDiscountAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("discountAmount"), filter.getMinDiscountAmount()));
        }

        if (filter.getMaxDiscountAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("discountAmount"), filter.getMaxDiscountAmount()));
        }

        if (filter.getMinLineTotal() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("lineTotal"), filter.getMinLineTotal()));
        }

        if (filter.getMaxLineTotal() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("lineTotal"), filter.getMaxLineTotal()));
        }

        if (filter.getNote() != null && !filter.getNote().isBlank()) {
            String like = "%" + filter.getNote().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("note")), like));
        }

        return spec;
    }
}
