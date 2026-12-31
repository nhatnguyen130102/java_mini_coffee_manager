package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.EmployeeViolation;
import com.example.demo.mapper.EmployeeViolationMapper;
import com.example.demo.repository.EmployeeViolationRepository;
import com.example.demo.service.iService.IEmployeeViolationService;
import com.example.demo.viewModel.employeeViolationVM.EmployeeViolationFilterVM;
import com.example.demo.viewModel.employeeViolationVM.EmployeeViolationCreateVM;
import com.example.demo.viewModel.employeeViolationVM.EmployeeViolationUpdateVM;
import com.example.demo.viewModel.employeeViolationVM.EmployeeViolationResponseVM;

@Service
public class EmployeeViolationService extends BaseService<
        EmployeeViolation, EmployeeViolationFilterVM, EmployeeViolationRepository,
        EmployeeViolationCreateVM, EmployeeViolationUpdateVM, EmployeeViolationResponseVM>
        implements IEmployeeViolationService {

    private final EmployeeViolationMapper mapper;

    public EmployeeViolationService(EmployeeViolationRepository repository,
            CodeGenerator codeGenerator, EmployeeViolationMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected EmployeeViolation toEntity(EmployeeViolationCreateVM dto) {
        EmployeeViolation entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'employee' from dto.getEmployeeId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(EmployeeViolation existing, EmployeeViolationUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getEmployeeId() != null, load Employee and assign it to existing.setEmployee(...).
    }

    @Override
    protected EmployeeViolationResponseVM toResponse(EmployeeViolation entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.EMPLOYEE_VIOLATION;
    }

    @Override
    protected Specification<EmployeeViolation> buildCustomSpec(EmployeeViolationFilterVM filter) {
        Specification<EmployeeViolation> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getViolationDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("violationDate"), filter.getViolationDateFrom()));
        }

        if (filter.getViolationDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("violationDate"), filter.getViolationDateTo()));
        }

        if (filter.getViolationType() != null && !filter.getViolationType().isBlank()) {
            String like = "%" + filter.getViolationType().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("violationType")), like));
        }

        if (filter.getMinPenaltyAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("penaltyAmount"), filter.getMinPenaltyAmount()));
        }

        if (filter.getMaxPenaltyAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("penaltyAmount"), filter.getMaxPenaltyAmount()));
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

    @Override
    protected void beforeCreate(EmployeeViolation entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(EmployeeViolation existing, EmployeeViolationUpdateVM dto) {

    }


}
