package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Payroll;
import com.example.demo.mapper.PayrollMapper;
import com.example.demo.repository.PayrollRepository;
import com.example.demo.service.iService.IPayrollService;
import com.example.demo.viewModel.payrollVM.PayrollFilterVM;
import com.example.demo.viewModel.payrollVM.PayrollCreateVM;
import com.example.demo.viewModel.payrollVM.PayrollUpdateVM;
import com.example.demo.viewModel.payrollVM.PayrollResponseVM;

@Service
public class PayrollService extends BaseService<
        Payroll, PayrollFilterVM, PayrollRepository,
        PayrollCreateVM, PayrollUpdateVM, PayrollResponseVM>
        implements IPayrollService {

    private final PayrollMapper mapper;

    public PayrollService(PayrollRepository repository,
            CodeGenerator codeGenerator, PayrollMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected Payroll toEntity(PayrollCreateVM dto) {
        Payroll entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'approvedBy' from dto.getApprovedById() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(Payroll existing, PayrollUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getApprovedById() != null, load Employee and assign it to existing.setApprovedBy(...).
    }

    @Override
    protected PayrollResponseVM toResponse(Payroll entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.PAYROLL;
    }

    @Override
    protected Specification<Payroll> buildCustomSpec(PayrollFilterVM filter) {
        Specification<Payroll> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getMinPayrollMonth() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("payrollMonth"), filter.getMinPayrollMonth()));
        }

        if (filter.getMaxPayrollMonth() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("payrollMonth"), filter.getMaxPayrollMonth()));
        }

        if (filter.getMinPayrollYear() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("payrollYear"), filter.getMinPayrollYear()));
        }

        if (filter.getMaxPayrollYear() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("payrollYear"), filter.getMaxPayrollYear()));
        }

        if (filter.getPeriodStartFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("periodStart"), filter.getPeriodStartFrom()));
        }

        if (filter.getPeriodStartTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("periodStart"), filter.getPeriodStartTo()));
        }

        if (filter.getPeriodEndFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("periodEnd"), filter.getPeriodEndFrom()));
        }

        if (filter.getPeriodEndTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("periodEnd"), filter.getPeriodEndTo()));
        }

        if (filter.getMinTotalGross() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("totalGross"), filter.getMinTotalGross()));
        }

        if (filter.getMaxTotalGross() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("totalGross"), filter.getMaxTotalGross()));
        }

        if (filter.getMinTotalDeduction() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("totalDeduction"), filter.getMinTotalDeduction()));
        }

        if (filter.getMaxTotalDeduction() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("totalDeduction"), filter.getMaxTotalDeduction()));
        }

        if (filter.getMinTotalNet() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("totalNet"), filter.getMinTotalNet()));
        }

        if (filter.getMaxTotalNet() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("totalNet"), filter.getMaxTotalNet()));
        }

        if (filter.getStatus() != null && !filter.getStatus().isBlank()) {
            String like = "%" + filter.getStatus().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("status")), like));
        }

        if (filter.getApprovedAtFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("approvedAt"), filter.getApprovedAtFrom()));
        }

        if (filter.getApprovedAtTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("approvedAt"), filter.getApprovedAtTo()));
        }

        if (filter.getApprovedById() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("approvedBy").get("id"), filter.getApprovedById()));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(Payroll entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(Payroll existing, PayrollUpdateVM dto) {

    }


}
