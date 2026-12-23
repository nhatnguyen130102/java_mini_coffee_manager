package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.EmployeeSchedule;
import com.example.demo.repository.EmployeeScheduleRepository;
import com.example.demo.service.iService.IEmployeeScheduleService;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleFilter;

@Service
public class EmployeeScheduleService extends BaseService<EmployeeSchedule, EmployeeScheduleFilter, EmployeeScheduleRepository>
        implements IEmployeeScheduleService {

    public EmployeeScheduleService(EmployeeScheduleRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.EMPLOYEE_SCHEDULE;
    }

    @Override
    protected Specification<EmployeeSchedule> buildCustomSpec(EmployeeScheduleFilter filter) {
        Specification<EmployeeSchedule> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getWorkShiftId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("workShift").get("id"), filter.getWorkShiftId()));
        }

        if (filter.getWorkDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("workDate"), filter.getWorkDateFrom()));
        }

        if (filter.getWorkDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("workDate"), filter.getWorkDateTo()));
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
}
