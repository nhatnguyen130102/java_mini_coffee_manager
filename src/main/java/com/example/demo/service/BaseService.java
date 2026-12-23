package com.example.demo.service;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.BaseEntity;
import com.example.demo.repository.BaseRepository;
import com.example.demo.service.iService.IService;
import com.example.demo.viewModel.BaseFilterVM;

import jakarta.persistence.EntityNotFoundException;

public abstract class BaseService<T extends BaseEntity, F extends BaseFilterVM, R extends BaseRepository<T>>
        implements IService<T, F, Long> {

    protected final R repository;
    protected final CodeGenerator codeGenerator;

    protected BaseService(R repository, CodeGenerator codeGenerator) {
        this.repository = repository;
        this.codeGenerator = codeGenerator;
    }

    protected CodeType getCodeType() {
        return null;
    }

    protected Specification<T> buildBaseSpec(F filter) {
        Specification<T> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("id"), filter.getId()));
        }
        if (filter.getCode() != null && !filter.getCode().isBlank()) {
            String like = "%" + filter.getCode().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("code")), like));
        }
        if (filter.getActive() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("active"), filter.getActive()));
        }
        if (filter.getCreatedAtFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("createdAt"), filter.getCreatedAtFrom()));
        }
        if (filter.getCreatedAtTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("createdAt"), filter.getCreatedAtTo()));
        }
        if (filter.getCreatedBy() != null && !filter.getCreatedBy().isBlank()) {
            String like = "%" + filter.getCreatedBy().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("createdBy")), like));
        }
        return spec;
    }

    protected Specification<T> buildCustomSpec(F filter) {
        return (root, query, cb) -> cb.conjunction();
    }

    protected Specification<T> buildSpec(F filter) {
        return buildBaseSpec(filter).and(buildCustomSpec(filter));
    }

    protected void beforeCreate(T entity) {
        if ((entity.getCode() == null || entity.getCode().isBlank())
                && getCodeType() != null && codeGenerator != null) {
            entity.setCode(codeGenerator.generate(getCodeType()));
        }
        if (entity.getActive() == null) {
            entity.setActive(true);
        }
    }

    protected void beforeUpdate(T existing, T incoming) {
        incoming.setId(existing.getId());
        if (incoming.getCode() == null || incoming.getCode().isBlank()) {
            incoming.setCode(existing.getCode());
        }
        if (incoming.getActive() == null) {
            incoming.setActive(existing.getActive());
        }
    }

    @Override
    @Transactional(readOnly = true)
    public Page<T> findAll(Pageable pageable, F filter) {
        return repository.findAll(buildSpec(filter), pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public List<T> findAllList(F filter) {
        return repository.findAll(buildSpec(filter));
    }

    @Override
    @Transactional(readOnly = true)
    public T findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Không tìm thấy bản ghi với id = " + id));
    }

    @Override
    @Transactional
    public T create(T entity) {
        entity.setId(null);
        entity.setCode(null); // nếu sinh ở BE/DB
        entity.setActive(true);
        entity.setCreatedAt(null);
        entity.setCreatedBy(null);
        entity.setUpdatedAt(null);
        entity.setUpdatedBy(null);
        beforeCreate(entity);
        return repository.save(entity);
    }

    @Override
    @Transactional
    public T update(Long id, T incoming) {
        T existing = findById(id);
        beforeUpdate(existing, incoming);
        incoming.setId(null);
        incoming.setCode(null); // nếu sinh ở BE/DB
        incoming.setActive(true);
        incoming.setCreatedAt(null);
        incoming.setCreatedBy(null);
        incoming.setUpdatedAt(null);
        incoming.setUpdatedBy(null);
        return repository.save(incoming);
    }

    @Override
    @Transactional
    public void softDelete(Long id) {
        T existing = findById(id);
        existing.setActive(false);
        repository.save(existing);
    }

    @Override
    @Transactional
    public void hardDelete(Long id) {
        T existing = findById(id);
        repository.delete(existing);
    }
}