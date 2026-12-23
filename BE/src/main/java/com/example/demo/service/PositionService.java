package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Position;
import com.example.demo.repository.PositionRepository;
import com.example.demo.service.iService.IPositionService;
import com.example.demo.viewModel.positionVM.PositionFilter;

@Service
public class PositionService extends BaseService<Position, PositionFilter, PositionRepository>
        implements IPositionService {

    public PositionService(PositionRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.POSITION;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByName(String name) {
        return name != null && repository.existsByNameIgnoreCase(name.trim());
    }

    @Override
    protected Specification<Position> buildCustomSpec(PositionFilter filter) {
        Specification<Position> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getMinBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("baseSalary"), filter.getMinBaseSalary()));
        }

        if (filter.getMaxBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("baseSalary"), filter.getMaxBaseSalary()));
        }

        return spec;
    }

    @Override
    protected void beforeCreate(Position entity) {
        super.beforeCreate(entity);
        if (existsByName(entity.getName())) {
            throw new IllegalArgumentException("Chức vụ đã tồn tại: " + entity.getName());
        }
    }
}