package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.WorkShift;
import com.example.demo.repository.WorkShiftRepository;
import com.example.demo.service.iService.IWorkShiftService;
import com.example.demo.viewModel.workShiftVM.WorkShiftFilter;

@Service
public class WorkShiftService extends BaseService<WorkShift, WorkShiftFilter, WorkShiftRepository>
        implements IWorkShiftService {

    public WorkShiftService(WorkShiftRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.WORK_SHIFT;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByName(String name) {
        return name != null && repository.existsByNameIgnoreCase(name.trim());
    }

    @Override
    protected Specification<WorkShift> buildCustomSpec(WorkShiftFilter filter) {
        Specification<WorkShift> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getStartTimeFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("startTime"), filter.getStartTimeFrom()));
        }

        if (filter.getStartTimeTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("startTime"), filter.getStartTimeTo()));
        }

        if (filter.getEndTimeFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("endTime"), filter.getEndTimeFrom()));
        }

        if (filter.getEndTimeTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("endTime"), filter.getEndTimeTo()));
        }

        if (filter.getMinBreakMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("breakMinutes"), filter.getMinBreakMinutes()));
        }

        if (filter.getMaxBreakMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("breakMinutes"), filter.getMaxBreakMinutes()));
        }

        if (filter.getMinShiftAllowance() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("shiftAllowance"), filter.getMinShiftAllowance()));
        }

        if (filter.getMaxShiftAllowance() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("shiftAllowance"), filter.getMaxShiftAllowance()));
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
}
