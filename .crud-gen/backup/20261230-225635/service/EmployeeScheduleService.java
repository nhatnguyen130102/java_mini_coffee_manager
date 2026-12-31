package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.EmployeeSchedule;
import com.example.demo.mapper.EmployeeScheduleMapper;
import com.example.demo.repository.EmployeeScheduleRepository;
import com.example.demo.service.iService.IEmployeeScheduleService;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleFilterVM;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleCreateVM;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleUpdateVM;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleResponseVM;

@Service
public class EmployeeScheduleService extends BaseService<
        EmployeeSchedule, EmployeeScheduleFilterVM, EmployeeScheduleRepository,
        EmployeeScheduleCreateVM, EmployeeScheduleUpdateVM, EmployeeScheduleResponseVM>
        implements IEmployeeScheduleService {

    private final EmployeeScheduleMapper mapper;

    public EmployeeScheduleService(EmployeeScheduleRepository repository,
            CodeGenerator codeGenerator, EmployeeScheduleMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected EmployeeSchedule toEntity(EmployeeScheduleCreateVM dto) {
        EmployeeSchedule entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'employee' from dto.getEmployeeId() and assign it to entity.
        // TODO: Resolve relation 'workShift' from dto.getWorkShiftId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(EmployeeSchedule existing, EmployeeScheduleUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getEmployeeId() != null, load Employee and assign it to existing.setEmployee(...).
        // TODO: If dto.getWorkShiftId() != null, load WorkShift and assign it to existing.setWorkShift(...).
    }

    @Override
    protected EmployeeScheduleResponseVM toResponse(EmployeeSchedule entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.EMPLOYEE_SCHEDULE;
    }

    @Override
    protected Specification<EmployeeSchedule> buildCustomSpec(EmployeeScheduleFilterVM filter) {
        Specification<EmployeeSchedule> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getWorkShiftId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("workShift").get("id"), filter.getWorkShiftId()));
        }

        if (filter.getWorkDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("workDate"), filter.getWorkDateFrom()));
        }

        if (filter.getWorkDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("workDate"), filter.getWorkDateTo()));
        }

        if (filter.getStatus() != null && !filter.getStatus().isBlank()) {
            String like = "%" + filter.getStatus().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("status")), like));
        }

        if (filter.getNote() != null && !filter.getNote().isBlank()) {
            String like = "%" + filter.getNote().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("note")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(EmployeeSchedule entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(EmployeeSchedule existing, EmployeeScheduleUpdateVM dto) {

    }


}
