package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.PayrollDetail;
import com.example.demo.mapper.PayrollDetailMapper;
import com.example.demo.repository.PayrollDetailRepository;
import com.example.demo.service.iService.IPayrollDetailService;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailFilterVM;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailCreateVM;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailUpdateVM;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailResponseVM;

@Service
public class PayrollDetailService extends BaseService<
        PayrollDetail, PayrollDetailFilterVM, PayrollDetailRepository,
        PayrollDetailCreateVM, PayrollDetailUpdateVM, PayrollDetailResponseVM>
        implements IPayrollDetailService {

    private final PayrollDetailMapper mapper;

    public PayrollDetailService(PayrollDetailRepository repository,
            CodeGenerator codeGenerator, PayrollDetailMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected PayrollDetail toEntity(PayrollDetailCreateVM dto) {
        PayrollDetail entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'payroll' from dto.getPayrollId() and assign it to entity.
        // TODO: Resolve relation 'employee' from dto.getEmployeeId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(PayrollDetail existing, PayrollDetailUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getPayrollId() != null, load Payroll and assign it to existing.setPayroll(...).
        // TODO: If dto.getEmployeeId() != null, load Employee and assign it to existing.setEmployee(...).
    }

    @Override
    protected PayrollDetailResponseVM toResponse(PayrollDetail entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.PAYROLL_DETAIL;
    }

    @Override
    protected Specification<PayrollDetail> buildCustomSpec(PayrollDetailFilterVM filter) {
        Specification<PayrollDetail> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getPayrollId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("payroll").get("id"), filter.getPayrollId()));
        }

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getMinWorkDays() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("workDays"), filter.getMinWorkDays()));
        }

        if (filter.getMaxWorkDays() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("workDays"), filter.getMaxWorkDays()));
        }

        if (filter.getMinOvertimeHours() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("overtimeHours"), filter.getMinOvertimeHours()));
        }

        if (filter.getMaxOvertimeHours() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("overtimeHours"), filter.getMaxOvertimeHours()));
        }

        if (filter.getMinBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("baseSalary"), filter.getMinBaseSalary()));
        }

        if (filter.getMaxBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("baseSalary"), filter.getMaxBaseSalary()));
        }

        if (filter.getMinAllowance() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("allowance"), filter.getMinAllowance()));
        }

        if (filter.getMaxAllowance() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("allowance"), filter.getMaxAllowance()));
        }

        if (filter.getMinOvertimePay() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("overtimePay"), filter.getMinOvertimePay()));
        }

        if (filter.getMaxOvertimePay() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("overtimePay"), filter.getMaxOvertimePay()));
        }

        if (filter.getMinRewardAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("rewardAmount"), filter.getMinRewardAmount()));
        }

        if (filter.getMaxRewardAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("rewardAmount"), filter.getMaxRewardAmount()));
        }

        if (filter.getMinViolationDeduction() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("violationDeduction"), filter.getMinViolationDeduction()));
        }

        if (filter.getMaxViolationDeduction() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("violationDeduction"), filter.getMaxViolationDeduction()));
        }

        if (filter.getMinInsuranceDeduction() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("insuranceDeduction"), filter.getMinInsuranceDeduction()));
        }

        if (filter.getMaxInsuranceDeduction() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("insuranceDeduction"), filter.getMaxInsuranceDeduction()));
        }

        if (filter.getMinGrossSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("grossSalary"), filter.getMinGrossSalary()));
        }

        if (filter.getMaxGrossSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("grossSalary"), filter.getMaxGrossSalary()));
        }

        if (filter.getMinNetSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("netSalary"), filter.getMinNetSalary()));
        }

        if (filter.getMaxNetSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("netSalary"), filter.getMaxNetSalary()));
        }

        if (filter.getNote() != null && !filter.getNote().isBlank()) {
            String like = "%" + filter.getNote().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("note")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(PayrollDetail entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(PayrollDetail existing, PayrollDetailUpdateVM dto) {

    }


}
