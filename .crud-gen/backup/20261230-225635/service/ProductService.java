package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Product;
import com.example.demo.mapper.ProductMapper;
import com.example.demo.repository.ProductRepository;
import com.example.demo.service.iService.IProductService;
import com.example.demo.viewModel.productVM.ProductFilterVM;
import com.example.demo.viewModel.productVM.ProductCreateVM;
import com.example.demo.viewModel.productVM.ProductUpdateVM;
import com.example.demo.viewModel.productVM.ProductResponseVM;

@Service
public class ProductService extends BaseService<
        Product, ProductFilterVM, ProductRepository,
        ProductCreateVM, ProductUpdateVM, ProductResponseVM>
        implements IProductService {

    private final ProductMapper mapper;

    public ProductService(ProductRepository repository,
            CodeGenerator codeGenerator, ProductMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected Product toEntity(ProductCreateVM dto) {
        Product entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'category' from dto.getCategoryId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(Product existing, ProductUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getCategoryId() != null, load Category and assign it to existing.setCategory(...).
    }

    @Override
    protected ProductResponseVM toResponse(Product entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.PRODUCT;
    }

    @Override
    protected Specification<Product> buildCustomSpec(ProductFilterVM filter) {
        Specification<Product> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getCategoryId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("category").get("id"), filter.getCategoryId()));
        }

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getMinPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("price"), filter.getMinPrice()));
        }

        if (filter.getMaxPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("price"), filter.getMaxPrice()));
        }

        if (filter.getMinCostPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("costPrice"), filter.getMinCostPrice()));
        }

        if (filter.getMaxCostPrice() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("costPrice"), filter.getMaxCostPrice()));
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
            spec = spec.and((root, query, cb) -> cb.equal(root.get("isAvailable"), filter.getIsAvailable()));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(Product entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(Product existing, ProductUpdateVM dto) {

    }


}
