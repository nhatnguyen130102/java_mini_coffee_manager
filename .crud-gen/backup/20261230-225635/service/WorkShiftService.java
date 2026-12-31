package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.WorkShift;
import com.example.demo.mapper.WorkShiftMapper;
import com.example.demo.repository.WorkShiftRepository;
import com.example.demo.service.iService.IWorkShiftService;
import com.example.demo.viewModel.workShiftVM.WorkShiftFilterVM;
import com.example.demo.viewModel.workShiftVM.WorkShiftCreateVM;
import com.example.demo.viewModel.workShiftVM.WorkShiftUpdateVM;
import com.example.demo.viewModel.workShiftVM.WorkShiftResponseVM;

@Service
public class WorkShiftService extends BaseService<
        WorkShift, WorkShiftFilterVM, WorkShiftRepository,
        WorkShiftCreateVM, WorkShiftUpdateVM, WorkShiftResponseVM>
        implements IWorkShiftService {

    private final WorkShiftMapper mapper;

    public WorkShiftService(WorkShiftRepository repository,
            CodeGenerator codeGenerator, WorkShiftMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected WorkShift toEntity(WorkShiftCreateVM dto) {
        WorkShift entity = mapper.toEntity(dto);

        return entity;
    }

    @Override
    protected void updateEntity(WorkShift existing, WorkShiftUpdateVM dto) {
        mapper.updateEntity(dto, existing);

    }

    @Override
    protected WorkShiftResponseVM toResponse(WorkShift entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.WORK_SHIFT;
    }

    @Override
    protected Specification<WorkShift> buildCustomSpec(WorkShiftFilterVM filter) {
        Specification<WorkShift> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getStartTimeFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("startTime"), filter.getStartTimeFrom()));
        }

        if (filter.getStartTimeTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("startTime"), filter.getStartTimeTo()));
        }

        if (filter.getEndTimeFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("endTime"), filter.getEndTimeFrom()));
        }

        if (filter.getEndTimeTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("endTime"), filter.getEndTimeTo()));
        }

        if (filter.getMinBreakMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("breakMinutes"), filter.getMinBreakMinutes()));
        }

        if (filter.getMaxBreakMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("breakMinutes"), filter.getMaxBreakMinutes()));
        }

        if (filter.getMinShiftAllowance() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("shiftAllowance"), filter.getMinShiftAllowance()));
        }

        if (filter.getMaxShiftAllowance() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("shiftAllowance"), filter.getMaxShiftAllowance()));
        }

        if (filter.getDescription() != null && !filter.getDescription().isBlank()) {
            String like = "%" + filter.getDescription().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("description")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(WorkShift entity) {
        super.beforeCreate(entity);
        if (existsByName(entity.getName())) {
            throw new IllegalArgumentException("WorkShift đã tồn tại với name: " + entity.getName());
        }
    }

    @Override
    protected void beforeUpdate(WorkShift existing, WorkShiftUpdateVM dto) {
        if (dto.getName() != null && existsByNameAndIdNot(dto.getName(), existing.getId())) {
            throw new IllegalArgumentException("WorkShift đã tồn tại với name: " + dto.getName());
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
