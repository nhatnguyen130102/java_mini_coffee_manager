package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.ProductRecipe;
import com.example.demo.repository.ProductRecipeRepository;
import com.example.demo.service.iService.IProductRecipeService;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeFilter;

@Service
public class ProductRecipeService extends BaseService<ProductRecipe, ProductRecipeFilter, ProductRecipeRepository>
        implements IProductRecipeService {

    public ProductRecipeService(ProductRecipeRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.PRODUCT_RECIPE;
    }

    @Override
    protected Specification<ProductRecipe> buildCustomSpec(ProductRecipeFilter filter) {
        Specification<ProductRecipe> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getProductId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("product").get("id"), filter.getProductId()));
        }

        if (filter.getIngredientId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("ingredient").get("id"), filter.getIngredientId()));
        }

        if (filter.getMinQuantityRequired() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("quantityRequired"), filter.getMinQuantityRequired()));
        }

        if (filter.getMaxQuantityRequired() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("quantityRequired"), filter.getMaxQuantityRequired()));
        }

        if (filter.getUnit() != null && !filter.getUnit().isBlank()) {
            String like = "%" + filter.getUnit().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("unit")), like));
        }

        return spec;
    }
}
