package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.InventoryTransaction;
import com.example.demo.mapper.InventoryTransactionMapper;
import com.example.demo.repository.InventoryTransactionRepository;
import com.example.demo.service.iService.IInventoryTransactionService;
import com.example.demo.viewModel.inventoryTransactionVM.InventoryTransactionFilterVM;
import com.example.demo.viewModel.inventoryTransactionVM.InventoryTransactionCreateVM;
import com.example.demo.viewModel.inventoryTransactionVM.InventoryTransactionUpdateVM;
import com.example.demo.viewModel.inventoryTransactionVM.InventoryTransactionResponseVM;

@Service
public class InventoryTransactionService extends BaseService<
        InventoryTransaction, InventoryTransactionFilterVM, InventoryTransactionRepository,
        InventoryTransactionCreateVM, InventoryTransactionUpdateVM, InventoryTransactionResponseVM>
        implements IInventoryTransactionService {

    private final InventoryTransactionMapper mapper;

    public InventoryTransactionService(InventoryTransactionRepository repository,
            CodeGenerator codeGenerator, InventoryTransactionMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected InventoryTransaction toEntity(InventoryTransactionCreateVM dto) {
        InventoryTransaction entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'ingredient' from dto.getIngredientId() and assign it to entity.
        // TODO: Resolve relation 'supplier' from dto.getSupplierId() and assign it to entity.
        // TODO: Resolve relation 'performedBy' from dto.getPerformedById() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(InventoryTransaction existing, InventoryTransactionUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getIngredientId() != null, load Ingredient and assign it to existing.setIngredient(...).
        // TODO: If dto.getSupplierId() != null, load Supplier and assign it to existing.setSupplier(...).
        // TODO: If dto.getPerformedById() != null, load Employee and assign it to existing.setPerformedBy(...).
    }

    @Override
    protected InventoryTransactionResponseVM toResponse(InventoryTransaction entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.INVENTORY_TRANSACTION;
    }

    @Override
    protected Specification<InventoryTransaction> buildCustomSpec(InventoryTransactionFilterVM filter) {
        Specification<InventoryTransaction> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getIngredientId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("ingredient").get("id"), filter.getIngredientId()));
        }

        if (filter.getSupplierId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("supplier").get("id"), filter.getSupplierId()));
        }

        if (filter.getPerformedById() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("performedBy").get("id"), filter.getPerformedById()));
        }

        if (filter.getTransactionType() != null && !filter.getTransactionType().isBlank()) {
            String like = "%" + filter.getTransactionType().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("transactionType")), like));
        }

        if (filter.getMinQuantity() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("quantity"), filter.getMinQuantity()));
        }

        if (filter.getMaxQuantity() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("quantity"), filter.getMaxQuantity()));
        }

        if (filter.getMinUnitCost() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("unitCost"), filter.getMinUnitCost()));
        }

        if (filter.getMaxUnitCost() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("unitCost"), filter.getMaxUnitCost()));
        }

        if (filter.getMinBalanceAfter() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("balanceAfter"), filter.getMinBalanceAfter()));
        }

        if (filter.getMaxBalanceAfter() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("balanceAfter"), filter.getMaxBalanceAfter()));
        }

        if (filter.getReferenceCode() != null && !filter.getReferenceCode().isBlank()) {
            String like = "%" + filter.getReferenceCode().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("referenceCode")), like));
        }

        if (filter.getTransactionDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("transactionDate"), filter.getTransactionDateFrom()));
        }

        if (filter.getTransactionDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("transactionDate"), filter.getTransactionDateTo()));
        }

        if (filter.getNote() != null && !filter.getNote().isBlank()) {
            String like = "%" + filter.getNote().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("note")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(InventoryTransaction entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(InventoryTransaction existing, InventoryTransactionUpdateVM dto) {

    }


}
