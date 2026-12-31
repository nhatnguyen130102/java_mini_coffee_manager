package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.ProductRecipe;
import com.example.demo.mapper.ProductRecipeMapper;
import com.example.demo.repository.ProductRecipeRepository;
import com.example.demo.service.iService.IProductRecipeService;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeFilterVM;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeCreateVM;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeUpdateVM;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeResponseVM;

@Service
public class ProductRecipeService extends BaseService<
        ProductRecipe, ProductRecipeFilterVM, ProductRecipeRepository,
        ProductRecipeCreateVM, ProductRecipeUpdateVM, ProductRecipeResponseVM>
        implements IProductRecipeService {

    private final ProductRecipeMapper mapper;

    public ProductRecipeService(ProductRecipeRepository repository,
            CodeGenerator codeGenerator, ProductRecipeMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected ProductRecipe toEntity(ProductRecipeCreateVM dto) {
        ProductRecipe entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'product' from dto.getProductId() and assign it to entity.
        // TODO: Resolve relation 'ingredient' from dto.getIngredientId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(ProductRecipe existing, ProductRecipeUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getProductId() != null, load Product and assign it to existing.setProduct(...).
        // TODO: If dto.getIngredientId() != null, load Ingredient and assign it to existing.setIngredient(...).
    }

    @Override
    protected ProductRecipeResponseVM toResponse(ProductRecipe entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.PRODUCT_RECIPE;
    }

    @Override
    protected Specification<ProductRecipe> buildCustomSpec(ProductRecipeFilterVM filter) {
        Specification<ProductRecipe> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getProductId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("product").get("id"), filter.getProductId()));
        }

        if (filter.getIngredientId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("ingredient").get("id"), filter.getIngredientId()));
        }

        if (filter.getMinQuantityRequired() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("quantityRequired"), filter.getMinQuantityRequired()));
        }

        if (filter.getMaxQuantityRequired() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("quantityRequired"), filter.getMaxQuantityRequired()));
        }

        if (filter.getUnit() != null && !filter.getUnit().isBlank()) {
            String like = "%" + filter.getUnit().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("unit")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(ProductRecipe entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(ProductRecipe existing, ProductRecipeUpdateVM dto) {

    }


}
