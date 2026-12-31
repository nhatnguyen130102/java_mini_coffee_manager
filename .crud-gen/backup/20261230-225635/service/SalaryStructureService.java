package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.SalaryStructure;
import com.example.demo.mapper.SalaryStructureMapper;
import com.example.demo.repository.SalaryStructureRepository;
import com.example.demo.service.iService.ISalaryStructureService;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureFilterVM;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureCreateVM;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureUpdateVM;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureResponseVM;

@Service
public class SalaryStructureService extends BaseService<
        SalaryStructure, SalaryStructureFilterVM, SalaryStructureRepository,
        SalaryStructureCreateVM, SalaryStructureUpdateVM, SalaryStructureResponseVM>
        implements ISalaryStructureService {

    private final SalaryStructureMapper mapper;

    public SalaryStructureService(SalaryStructureRepository repository,
            CodeGenerator codeGenerator, SalaryStructureMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected SalaryStructure toEntity(SalaryStructureCreateVM dto) {
        SalaryStructure entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'employee' from dto.getEmployeeId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(SalaryStructure existing, SalaryStructureUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getEmployeeId() != null, load Employee and assign it to existing.setEmployee(...).
    }

    @Override
    protected SalaryStructureResponseVM toResponse(SalaryStructure entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.SALARY_STRUCTURE;
    }

    @Override
    protected Specification<SalaryStructure> buildCustomSpec(SalaryStructureFilterVM filter) {
        Specification<SalaryStructure> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getMinBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("baseSalary"), filter.getMinBaseSalary()));
        }

        if (filter.getMaxBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("baseSalary"), filter.getMaxBaseSalary()));
        }

        if (filter.getMinHourlyRate() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("hourlyRate"), filter.getMinHourlyRate()));
        }

        if (filter.getMaxHourlyRate() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("hourlyRate"), filter.getMaxHourlyRate()));
        }

        if (filter.getMinOvertimeRate() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("overtimeRate"), filter.getMinOvertimeRate()));
        }

        if (filter.getMaxOvertimeRate() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("overtimeRate"), filter.getMaxOvertimeRate()));
        }

        if (filter.getMinAllowance() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("allowance"), filter.getMinAllowance()));
        }

        if (filter.getMaxAllowance() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("allowance"), filter.getMaxAllowance()));
        }

        if (filter.getMinInsuranceDeduction() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("insuranceDeduction"), filter.getMinInsuranceDeduction()));
        }

        if (filter.getMaxInsuranceDeduction() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("insuranceDeduction"), filter.getMaxInsuranceDeduction()));
        }

        if (filter.getEffectiveFromFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("effectiveFrom"), filter.getEffectiveFromFrom()));
        }

        if (filter.getEffectiveFromTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("effectiveFrom"), filter.getEffectiveFromTo()));
        }

        if (filter.getEffectiveToFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("effectiveTo"), filter.getEffectiveToFrom()));
        }

        if (filter.getEffectiveToTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("effectiveTo"), filter.getEffectiveToTo()));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(SalaryStructure entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(SalaryStructure existing, SalaryStructureUpdateVM dto) {

    }


}
