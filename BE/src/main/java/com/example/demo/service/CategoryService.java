package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Category;
import com.example.demo.repository.CategoryRepository;
import com.example.demo.service.iService.ICategoryService;
import com.example.demo.viewModel.categoryVM.CategoryFilter;

@Service
public class CategoryService extends BaseService<Category, CategoryFilter, CategoryRepository>
        implements ICategoryService {

    public CategoryService(CategoryRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.CATEGORY;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByName(String name) {
        return name != null && repository.existsByNameIgnoreCase(name.trim());
    }

    @Override
    protected Specification<Category> buildCustomSpec(CategoryFilter filter) {
        Specification<Category> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getDescription() != null && !filter.getDescription().isBlank()) {
            String like = "%" + filter.getDescription().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("description")), like));
        }

        if (filter.getParentId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("parent").get("id"), filter.getParentId()));
        }

        return spec;
    }

    @Override
    protected void beforeCreate(Category entity) {
        super.beforeCreate(entity);
        if (existsByName(entity.getName())) {
            throw new IllegalArgumentException("Category đã tồn tại với name: " + entity.getName());
        }
    }
}
