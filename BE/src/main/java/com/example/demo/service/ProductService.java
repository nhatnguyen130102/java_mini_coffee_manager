package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Product;
import com.example.demo.repository.ProductRepository;
import com.example.demo.service.iService.IProductService;
import com.example.demo.viewModel.productVM.ProductFilter;

@Service
public class ProductService extends BaseService<Product, ProductFilter, ProductRepository>
        implements IProductService {

    public ProductService(ProductRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.PRODUCT;
    }

    @Override
    protected Specification<Product> buildCustomSpec(ProductFilter filter) {
        Specification<Product> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getCategoryId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("category").get("id"), filter.getCategoryId()));
        }

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getMinPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("price"), filter.getMinPrice()));
        }

        if (filter.getMaxPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("price"), filter.getMaxPrice()));
        }

        if (filter.getMinCostPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("costPrice"), filter.getMinCostPrice()));
        }

        if (filter.getMaxCostPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("costPrice"), filter.getMaxCostPrice()));
        }

        if (filter.getUnit() != null && !filter.getUnit().isBlank()) {
            String like = "%" + filter.getUnit().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("unit")), like));
        }

        if (filter.getImageUrl() != null && !filter.getImageUrl().isBlank()) {
            String like = "%" + filter.getImageUrl().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("imageUrl")), like));
        }

        if (filter.getDescription() != null && !filter.getDescription().isBlank()) {
            String like = "%" + filter.getDescription().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("description")), like));
        }

        if (filter.getIsAvailable() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("isAvailable"), filter.getIsAvailable()));
        }

        return spec;
    }
}
