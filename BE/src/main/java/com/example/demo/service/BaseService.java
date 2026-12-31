
package com.example.demo.service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.BaseEntity;
import com.example.demo.repository.BaseRepository;
import com.example.demo.viewModel.BaseFilterVM;

import jakarta.persistence.EntityNotFoundException;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

public abstract class BaseService<T extends BaseEntity, F extends BaseFilterVM, R extends BaseRepository<T>, C, U, RES> {

    protected final R repository;
    protected final CodeGenerator codeGenerator;

    protected BaseService(
            R repository,
            CodeGenerator codeGenerator) {
        this.repository = repository;
        this.codeGenerator = codeGenerator;
    }

    // =========================
    // Abstract methods
    // =========================

    protected abstract T toEntity(C dto);

    protected abstract void updateEntity(T existing, U dto);

    protected abstract RES toResponse(T entity);

    protected abstract CodeType getCodeType();

    // =========================
    // Extension hooks
    // =========================

    protected Specification<T> buildCustomSpec(F filter) {
        return (root, query, cb) -> cb.conjunction();
    }

    protected void beforeCreate(T entity) {
    }

    protected void beforeUpdate(T existing, U dto) {
    }

    protected void beforeDelete(T existing) {
    }

    // =========================
    // Internal helpers
    // =========================

    @Transactional(readOnly = true)
    protected T findEntityById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Không tìm thấy dữ liệu với ID: " + id));
    }

    // =========================
    // CREATE
    // =========================

    @Transactional
    public RES create(C dto) {
        T entity = toEntity(dto);

        // Không cho client tự truyền các trường hệ thống.
        entity.setId(null);
        entity.setCode(null);
        entity.setActive(true);
        entity.setCreatedAt(null);
        entity.setCreatedBy(null);
        entity.setUpdatedAt(null);
        entity.setUpdatedBy(null);

        // Generate code nếu Entity có CodeType.
        if (getCodeType() != null) {
            entity.setCode(codeGenerator.generate(getCodeType()));
        }

        beforeCreate(entity);

        T saved = repository.save(entity);

        return toResponse(saved);
    }

    // =========================
    // UPDATE
    // =========================

    @Transactional
    public RES update(Long id, U dto) {
        T existing = findEntityById(id);

        beforeUpdate(existing, dto);

        updateEntity(existing, dto);

        T saved = repository.save(existing);

        return toResponse(saved);
    }

    // =========================
    // GET BY ID
    // =========================

    @Transactional(readOnly = true)
    public RES findById(Long id) {
        T entity = findEntityById(id);
        return toResponse(entity);
    }

    // =========================
    // GET ALL
    // =========================

    @Transactional(readOnly = true)
    public Page<RES> findAll(
            Pageable pageable,
            F filter) {

        Specification<T> spec = buildCustomSpec(filter);

        return repository.findAll(spec, pageable)
                .map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public List<RES> findAllList(F filter) {
        Specification<T> spec = buildCustomSpec(filter);

        return repository.findAll(spec)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // =========================
    // DELETE
    // =========================

    @Transactional
    public void delete(Long id, boolean soft) {
        T existing = findEntityById(id);

        beforeDelete(existing);

        if (soft) {
            existing.setActive(false);
            repository.save(existing);
        } else {
            repository.delete(existing);
        }
    }
}
