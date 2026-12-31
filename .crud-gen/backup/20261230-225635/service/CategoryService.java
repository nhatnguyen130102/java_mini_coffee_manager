package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Category;
import com.example.demo.mapper.CategoryMapper;
import com.example.demo.repository.CategoryRepository;
import com.example.demo.service.iService.ICategoryService;
import com.example.demo.viewModel.categoryVM.CategoryFilterVM;
import com.example.demo.viewModel.categoryVM.CategoryCreateVM;
import com.example.demo.viewModel.categoryVM.CategoryUpdateVM;
import com.example.demo.viewModel.categoryVM.CategoryResponseVM;

@Service
public class CategoryService extends BaseService<
        Category, CategoryFilterVM, CategoryRepository,
        CategoryCreateVM, CategoryUpdateVM, CategoryResponseVM>
        implements ICategoryService {

    private final CategoryMapper mapper;

    public CategoryService(CategoryRepository repository,
            CodeGenerator codeGenerator, CategoryMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected Category toEntity(CategoryCreateVM dto) {
        Category entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'parent' from dto.getParentId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(Category existing, CategoryUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getParentId() != null, load Category and assign it to existing.setParent(...).
    }

    @Override
    protected CategoryResponseVM toResponse(Category entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.CATEGORY;
    }

    @Override
    protected Specification<Category> buildCustomSpec(CategoryFilterVM filter) {
        Specification<Category> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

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

    @Override
    protected void beforeUpdate(Category existing, CategoryUpdateVM dto) {
        if (dto.getName() != null && existsByNameAndIdNot(dto.getName(), existing.getId())) {
            throw new IllegalArgumentException("Category đã tồn tại với name: " + dto.getName());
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
