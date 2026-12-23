package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.InventoryTransaction;
import com.example.demo.repository.InventoryTransactionRepository;
import com.example.demo.service.iService.IInventoryTransactionService;
import com.example.demo.viewModel.inventoryTransactionVM.InventoryTransactionFilter;

@Service
public class InventoryTransactionService extends BaseService<InventoryTransaction, InventoryTransactionFilter, InventoryTransactionRepository>
        implements IInventoryTransactionService {

    public InventoryTransactionService(InventoryTransactionRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.INVENTORY_TRANSACTION;
    }

    @Override
    protected Specification<InventoryTransaction> buildCustomSpec(InventoryTransactionFilter filter) {
        Specification<InventoryTransaction> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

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
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("quantity"), filter.getMinQuantity()));
        }

        if (filter.getMaxQuantity() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("quantity"), filter.getMaxQuantity()));
        }

        if (filter.getMinUnitCost() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("unitCost"), filter.getMinUnitCost()));
        }

        if (filter.getMaxUnitCost() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("unitCost"), filter.getMaxUnitCost()));
        }

        if (filter.getMinBalanceAfter() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("balanceAfter"), filter.getMinBalanceAfter()));
        }

        if (filter.getMaxBalanceAfter() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("balanceAfter"), filter.getMaxBalanceAfter()));
        }

        if (filter.getReferenceCode() != null && !filter.getReferenceCode().isBlank()) {
            String like = "%" + filter.getReferenceCode().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("referenceCode")), like));
        }

        if (filter.getTransactionDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("transactionDate"), filter.getTransactionDateFrom()));
        }

        if (filter.getTransactionDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("transactionDate"), filter.getTransactionDateTo()));
        }

        if (filter.getNote() != null && !filter.getNote().isBlank()) {
            String like = "%" + filter.getNote().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("note")), like));
        }

        return spec;
    }
}
