package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Ingredient;
import com.example.demo.mapper.IngredientMapper;
import com.example.demo.repository.IngredientRepository;
import com.example.demo.service.iService.IIngredientService;
import com.example.demo.viewModel.ingredientVM.IngredientFilterVM;
import com.example.demo.viewModel.ingredientVM.IngredientCreateVM;
import com.example.demo.viewModel.ingredientVM.IngredientUpdateVM;
import com.example.demo.viewModel.ingredientVM.IngredientResponseVM;

@Service
public class IngredientService extends BaseService<
        Ingredient, IngredientFilterVM, IngredientRepository,
        IngredientCreateVM, IngredientUpdateVM, IngredientResponseVM>
        implements IIngredientService {

    private final IngredientMapper mapper;

    public IngredientService(IngredientRepository repository,
            CodeGenerator codeGenerator, IngredientMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected Ingredient toEntity(IngredientCreateVM dto) {
        Ingredient entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'supplier' from dto.getSupplierId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(Ingredient existing, IngredientUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getSupplierId() != null, load Supplier and assign it to existing.setSupplier(...).
    }

    @Override
    protected IngredientResponseVM toResponse(Ingredient entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.INGREDIENT;
    }

    @Override
    protected Specification<Ingredient> buildCustomSpec(IngredientFilterVM filter) {
        Specification<Ingredient> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getUnit() != null && !filter.getUnit().isBlank()) {
            String like = "%" + filter.getUnit().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("unit")), like));
        }

        if (filter.getMinStockQuantity() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("stockQuantity"), filter.getMinStockQuantity()));
        }

        if (filter.getMaxStockQuantity() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("stockQuantity"), filter.getMaxStockQuantity()));
        }

        if (filter.getMinMinStockLevel() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("minStockLevel"), filter.getMinMinStockLevel()));
        }

        if (filter.getMaxMinStockLevel() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("minStockLevel"), filter.getMaxMinStockLevel()));
        }

        if (filter.getMinUnitCost() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("unitCost"), filter.getMinUnitCost()));
        }

        if (filter.getMaxUnitCost() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("unitCost"), filter.getMaxUnitCost()));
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

    @Override
    protected void beforeUpdate(Ingredient existing, IngredientUpdateVM dto) {
        if (dto.getName() != null && existsByNameAndIdNot(dto.getName(), existing.getId())) {
            throw new IllegalArgumentException("Ingredient đã tồn tại với name: " + dto.getName());
        }
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByName(String name) {
        return name != null && repository.existsByNameIgnoreCase(name.trim());
    }
    @Override
    @Transactional(readOnly = true)
    public boolean existsByNameAndIdNot(String name, Long id) {
        return name != null && repository.existsByNameIgnoreCaseAndIdNot(name.trim(), id);
    }
}
