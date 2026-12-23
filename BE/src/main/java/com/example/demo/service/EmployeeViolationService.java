package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.EmployeeViolation;
import com.example.demo.repository.EmployeeViolationRepository;
import com.example.demo.service.iService.IEmployeeViolationService;
import com.example.demo.viewModel.employeeViolationVM.EmployeeViolationFilter;

@Service
public class EmployeeViolationService extends BaseService<EmployeeViolation, EmployeeViolationFilter, EmployeeViolationRepository>
        implements IEmployeeViolationService {

    public EmployeeViolationService(EmployeeViolationRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.EMPLOYEE_VIOLATION;
    }

    @Override
    protected Specification<EmployeeViolation> buildCustomSpec(EmployeeViolationFilter filter) {
        Specification<EmployeeViolation> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getViolationDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("violationDate"), filter.getViolationDateFrom()));
        }

        if (filter.getViolationDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("violationDate"), filter.getViolationDateTo()));
        }

        if (filter.getViolationType() != null && !filter.getViolationType().isBlank()) {
            String like = "%" + filter.getViolationType().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("violationType")), like));
        }

        if (filter.getMinPenaltyAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("penaltyAmount"), filter.getMinPenaltyAmount()));
        }

        if (filter.getMaxPenaltyAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("penaltyAmount"), filter.getMaxPenaltyAmount()));
        }

        if (filter.getDescription() != null && !filter.getDescription().isBlank()) {
            String like = "%" + filter.getDescription().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("description")), like));
        }

        if (filter.getStatus() != null && !filter.getStatus().isBlank()) {
            String like = "%" + filter.getStatus().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("status")), like));
        }

        return spec;
    }
}
