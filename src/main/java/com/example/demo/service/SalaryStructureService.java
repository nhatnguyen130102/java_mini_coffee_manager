package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.SalaryStructure;
import com.example.demo.repository.SalaryStructureRepository;
import com.example.demo.service.iService.ISalaryStructureService;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureFilter;

@Service
public class SalaryStructureService extends BaseService<SalaryStructure, SalaryStructureFilter, SalaryStructureRepository>
        implements ISalaryStructureService {

    public SalaryStructureService(SalaryStructureRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.SALARY_STRUCTURE;
    }

    @Override
    protected Specification<SalaryStructure> buildCustomSpec(SalaryStructureFilter filter) {
        Specification<SalaryStructure> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getMinBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("baseSalary"), filter.getMinBaseSalary()));
        }

        if (filter.getMaxBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("baseSalary"), filter.getMaxBaseSalary()));
        }

        if (filter.getMinHourlyRate() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("hourlyRate"), filter.getMinHourlyRate()));
        }

        if (filter.getMaxHourlyRate() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("hourlyRate"), filter.getMaxHourlyRate()));
        }

        if (filter.getMinOvertimeRate() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("overtimeRate"), filter.getMinOvertimeRate()));
        }

        if (filter.getMaxOvertimeRate() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("overtimeRate"), filter.getMaxOvertimeRate()));
        }

        if (filter.getMinAllowance() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("allowance"), filter.getMinAllowance()));
        }

        if (filter.getMaxAllowance() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("allowance"), filter.getMaxAllowance()));
        }

        if (filter.getMinInsuranceDeduction() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("insuranceDeduction"), filter.getMinInsuranceDeduction()));
        }

        if (filter.getMaxInsuranceDeduction() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("insuranceDeduction"), filter.getMaxInsuranceDeduction()));
        }

        if (filter.getEffectiveFromFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("effectiveFrom"), filter.getEffectiveFromFrom()));
        }

        if (filter.getEffectiveFromTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("effectiveFrom"), filter.getEffectiveFromTo()));
        }

        if (filter.getEffectiveToFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("effectiveTo"), filter.getEffectiveToFrom()));
        }

        if (filter.getEffectiveToTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("effectiveTo"), filter.getEffectiveToTo()));
        }

        return spec;
    }
}
