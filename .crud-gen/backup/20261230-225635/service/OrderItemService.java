package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.OrderItem;
import com.example.demo.mapper.OrderItemMapper;
import com.example.demo.repository.OrderItemRepository;
import com.example.demo.service.iService.IOrderItemService;
import com.example.demo.viewModel.orderItemVM.OrderItemFilterVM;
import com.example.demo.viewModel.orderItemVM.OrderItemCreateVM;
import com.example.demo.viewModel.orderItemVM.OrderItemUpdateVM;
import com.example.demo.viewModel.orderItemVM.OrderItemResponseVM;

@Service
public class OrderItemService extends BaseService<
        OrderItem, OrderItemFilterVM, OrderItemRepository,
        OrderItemCreateVM, OrderItemUpdateVM, OrderItemResponseVM>
        implements IOrderItemService {

    private final OrderItemMapper mapper;

    public OrderItemService(OrderItemRepository repository,
            CodeGenerator codeGenerator, OrderItemMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected OrderItem toEntity(OrderItemCreateVM dto) {
        OrderItem entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'order' from dto.getOrderId() and assign it to entity.
        // TODO: Resolve relation 'product' from dto.getProductId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(OrderItem existing, OrderItemUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getOrderId() != null, load Order and assign it to existing.setOrder(...).
        // TODO: If dto.getProductId() != null, load Product and assign it to existing.setProduct(...).
    }

    @Override
    protected OrderItemResponseVM toResponse(OrderItem entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.ORDER_ITEM;
    }

    @Override
    protected Specification<OrderItem> buildCustomSpec(OrderItemFilterVM filter) {
        Specification<OrderItem> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getOrderId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("order").get("id"), filter.getOrderId()));
        }

        if (filter.getProductId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("product").get("id"), filter.getProductId()));
        }

        if (filter.getMinQuantity() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("quantity"), filter.getMinQuantity()));
        }

        if (filter.getMaxQuantity() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("quantity"), filter.getMaxQuantity()));
        }

        if (filter.getMinUnitPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("unitPrice"), filter.getMinUnitPrice()));
        }

        if (filter.getMaxUnitPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("unitPrice"), filter.getMaxUnitPrice()));
        }

        if (filter.getMinDiscountAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("discountAmount"), filter.getMinDiscountAmount()));
        }

        if (filter.getMaxDiscountAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("discountAmount"), filter.getMaxDiscountAmount()));
        }

        if (filter.getMinLineTotal() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("lineTotal"), filter.getMinLineTotal()));
        }

        if (filter.getMaxLineTotal() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("lineTotal"), filter.getMaxLineTotal()));
        }

        if (filter.getNote() != null && !filter.getNote().isBlank()) {
            String like = "%" + filter.getNote().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("note")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(OrderItem entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(OrderItem existing, OrderItemUpdateVM dto) {

    }


}
