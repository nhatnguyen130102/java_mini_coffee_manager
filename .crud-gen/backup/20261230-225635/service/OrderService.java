package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Order;
import com.example.demo.mapper.OrderMapper;
import com.example.demo.repository.OrderRepository;
import com.example.demo.service.iService.IOrderService;
import com.example.demo.viewModel.orderVM.OrderFilterVM;
import com.example.demo.viewModel.orderVM.OrderCreateVM;
import com.example.demo.viewModel.orderVM.OrderUpdateVM;
import com.example.demo.viewModel.orderVM.OrderResponseVM;

@Service
public class OrderService extends BaseService<
        Order, OrderFilterVM, OrderRepository,
        OrderCreateVM, OrderUpdateVM, OrderResponseVM>
        implements IOrderService {

    private final OrderMapper mapper;

    public OrderService(OrderRepository repository,
            CodeGenerator codeGenerator, OrderMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected Order toEntity(OrderCreateVM dto) {
        Order entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'cashier' from dto.getCashierId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(Order existing, OrderUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getCashierId() != null, load Employee and assign it to existing.setCashier(...).
    }

    @Override
    protected OrderResponseVM toResponse(Order entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.ORDER;
    }

    @Override
    protected Specification<Order> buildCustomSpec(OrderFilterVM filter) {
        Specification<Order> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getCashierId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("cashier").get("id"), filter.getCashierId()));
        }

        if (filter.getOrderTimeFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("orderTime"), filter.getOrderTimeFrom()));
        }

        if (filter.getOrderTimeTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("orderTime"), filter.getOrderTimeTo()));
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
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("subtotal"), filter.getMinSubtotal()));
        }

        if (filter.getMaxSubtotal() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("subtotal"), filter.getMaxSubtotal()));
        }

        if (filter.getMinDiscountAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("discountAmount"), filter.getMinDiscountAmount()));
        }

        if (filter.getMaxDiscountAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("discountAmount"), filter.getMaxDiscountAmount()));
        }

        if (filter.getMinTaxAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("taxAmount"), filter.getMinTaxAmount()));
        }

        if (filter.getMaxTaxAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("taxAmount"), filter.getMaxTaxAmount()));
        }

        if (filter.getMinTotalAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("totalAmount"), filter.getMinTotalAmount()));
        }

        if (filter.getMaxTotalAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("totalAmount"), filter.getMaxTotalAmount()));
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

    @Override
    protected void beforeCreate(Order entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(Order existing, OrderUpdateVM dto) {

    }


}
