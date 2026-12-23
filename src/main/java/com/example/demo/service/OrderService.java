package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Order;
import com.example.demo.repository.OrderRepository;
import com.example.demo.service.iService.IOrderService;
import com.example.demo.viewModel.orderVM.OrderFilter;

@Service
public class OrderService extends BaseService<Order, OrderFilter, OrderRepository>
        implements IOrderService {

    public OrderService(OrderRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.ORDER;
    }

    @Override
    protected Specification<Order> buildCustomSpec(OrderFilter filter) {
        Specification<Order> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getCashierId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("cashier").get("id"), filter.getCashierId()));
        }

        if (filter.getOrderTimeFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("orderTime"), filter.getOrderTimeFrom()));
        }

        if (filter.getOrderTimeTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("orderTime"), filter.getOrderTimeTo()));
        }

        if (filter.getTableNumber() != null && !filter.getTableNumber().isBlank()) {
            String like = "%" + filter.getTableNumber().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("tableNumber")), like));
        }

        if (filter.getOrderType() != null && !filter.getOrderType().isBlank()) {
            String like = "%" + filter.getOrderType().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("orderType")), like));
        }

        if (filter.getMinSubtotal() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("subtotal"), filter.getMinSubtotal()));
        }

        if (filter.getMaxSubtotal() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("subtotal"), filter.getMaxSubtotal()));
        }

        if (filter.getMinDiscountAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("discountAmount"), filter.getMinDiscountAmount()));
        }

        if (filter.getMaxDiscountAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("discountAmount"), filter.getMaxDiscountAmount()));
        }

        if (filter.getMinTaxAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("taxAmount"), filter.getMinTaxAmount()));
        }

        if (filter.getMaxTaxAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("taxAmount"), filter.getMaxTaxAmount()));
        }

        if (filter.getMinTotalAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("totalAmount"), filter.getMinTotalAmount()));
        }

        if (filter.getMaxTotalAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("totalAmount"), filter.getMaxTotalAmount()));
        }

        if (filter.getStatus() != null && !filter.getStatus().isBlank()) {
            String like = "%" + filter.getStatus().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("status")), like));
        }

        if (filter.getNote() != null && !filter.getNote().isBlank()) {
            String like = "%" + filter.getNote().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("note")), like));
        }

        return spec;
    }
}
