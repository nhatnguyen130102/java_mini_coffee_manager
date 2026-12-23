package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Ingredient;
import com.example.demo.repository.IngredientRepository;
import com.example.demo.service.iService.IIngredientService;
import com.example.demo.viewModel.ingredientVM.IngredientFilter;

@Service
public class IngredientService extends BaseService<Ingredient, IngredientFilter, IngredientRepository>
        implements IIngredientService {

    public IngredientService(IngredientRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.INGREDIENT;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByName(String name) {
        return name != null && repository.existsByNameIgnoreCase(name.trim());
    }

    @Override
    protected Specification<Ingredient> buildCustomSpec(IngredientFilter filter) {
        Specification<Ingredient> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getUnit() != null && !filter.getUnit().isBlank()) {
            String like = "%" + filter.getUnit().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("unit")), like));
        }

        if (filter.getMinStockQuantity() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("stockQuantity"), filter.getMinStockQuantity()));
        }

        if (filter.getMaxStockQuantity() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("stockQuantity"), filter.getMaxStockQuantity()));
        }

        if (filter.getMinMinStockLevel() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("minStockLevel"), filter.getMinMinStockLevel()));
        }

        if (filter.getMaxMinStockLevel() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("minStockLevel"), filter.getMaxMinStockLevel()));
        }

        if (filter.getMinUnitCost() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("unitCost"), filter.getMinUnitCost()));
        }

        if (filter.getMaxUnitCost() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("unitCost"), filter.getMaxUnitCost()));
        }

        if (filter.getSupplierId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("supplier").get("id"), filter.getSupplierId()));
        }

        return spec;
    }

    @Override
    protected void beforeCreate(Ingredient entity) {
        super.beforeCreate(entity);
        if (existsByName(entity.getName())) {
            throw new IllegalArgumentException("Ingredient đã tồn tại với name: " + entity.getName());
        }
    }
}
