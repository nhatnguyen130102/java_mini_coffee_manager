package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Position;
import com.example.demo.mapper.PositionMapper;
import com.example.demo.repository.PositionRepository;
import com.example.demo.service.iService.IPositionService;
import com.example.demo.viewModel.positionVM.PositionFilterVM;
import com.example.demo.viewModel.positionVM.PositionCreateVM;
import com.example.demo.viewModel.positionVM.PositionUpdateVM;
import com.example.demo.viewModel.positionVM.PositionResponseVM;

@Service
public class PositionService extends BaseService<
        Position, PositionFilterVM, PositionRepository,
        PositionCreateVM, PositionUpdateVM, PositionResponseVM>
        implements IPositionService {

    private final PositionMapper mapper;

    public PositionService(PositionRepository repository,
            CodeGenerator codeGenerator, PositionMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected Position toEntity(PositionCreateVM dto) {
        Position entity = mapper.toEntity(dto);

        return entity;
    }

    @Override
    protected void updateEntity(Position existing, PositionUpdateVM dto) {
        mapper.updateEntity(dto, existing);

    }

    @Override
    protected PositionResponseVM toResponse(Position entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.POSITION;
    }

    @Override
    protected Specification<Position> buildCustomSpec(PositionFilterVM filter) {
        Specification<Position> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getMinBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("baseSalary"), filter.getMinBaseSalary()));
        }

        if (filter.getMaxBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("baseSalary"), filter.getMaxBaseSalary()));
        }

        if (filter.getDescription() != null && !filter.getDescription().isBlank()) {
            String like = "%" + filter.getDescription().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("description")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(Position entity) {
        super.beforeCreate(entity);
        if (existsByName(entity.getName())) {
            throw new IllegalArgumentException("Position đã tồn tại với name: " + entity.getName());
        }
    }

    @Override
    protected void beforeUpdate(Position existing, PositionUpdateVM dto) {
        if (dto.getName() != null && existsByNameAndIdNot(dto.getName(), existing.getId())) {
            throw new IllegalArgumentException("Position đã tồn tại với name: " + dto.getName());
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
