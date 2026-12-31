package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Employee;
import com.example.demo.mapper.EmployeeMapper;
import com.example.demo.repository.EmployeeRepository;
import com.example.demo.service.iService.IEmployeeService;
import com.example.demo.viewModel.employeeVM.EmployeeFilterVM;
import com.example.demo.viewModel.employeeVM.EmployeeCreateVM;
import com.example.demo.viewModel.employeeVM.EmployeeUpdateVM;
import com.example.demo.viewModel.employeeVM.EmployeeResponseVM;

@Service
public class EmployeeService extends BaseService<
        Employee, EmployeeFilterVM, EmployeeRepository,
        EmployeeCreateVM, EmployeeUpdateVM, EmployeeResponseVM>
        implements IEmployeeService {

    private final EmployeeMapper mapper;

    public EmployeeService(EmployeeRepository repository,
            CodeGenerator codeGenerator, EmployeeMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected Employee toEntity(EmployeeCreateVM dto) {
        Employee entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'user' from dto.getUserId() and assign it to entity.
        // TODO: Resolve relation 'position' from dto.getPositionId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(Employee existing, EmployeeUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getUserId() != null, load User and assign it to existing.setUser(...).
        // TODO: If dto.getPositionId() != null, load Position and assign it to existing.setPosition(...).
    }

    @Override
    protected EmployeeResponseVM toResponse(Employee entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.EMPLOYEE;
    }

    @Override
    protected Specification<Employee> buildCustomSpec(EmployeeFilterVM filter) {
        Specification<Employee> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getUserId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("user").get("id"), filter.getUserId()));
        }

        if (filter.getPositionId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("position").get("id"), filter.getPositionId()));
        }

        if (filter.getFullName() != null && !filter.getFullName().isBlank()) {
            String like = "%" + filter.getFullName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("fullName")), like));
        }

        if (filter.getPhoneNumber() != null && !filter.getPhoneNumber().isBlank()) {
            String like = "%" + filter.getPhoneNumber().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("phoneNumber")), like));
        }

        if (filter.getHireDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("hireDate"), filter.getHireDateFrom()));
        }

        if (filter.getHireDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("hireDate"), filter.getHireDateTo()));
        }

        if (filter.getTerminationDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("terminationDate"), filter.getTerminationDateFrom()));
        }

        if (filter.getTerminationDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("terminationDate"), filter.getTerminationDateTo()));
        }

        if (filter.getSalaryType() != null && !filter.getSalaryType().isBlank()) {
            String like = "%" + filter.getSalaryType().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("salaryType")), like));
        }

        if (filter.getMinBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("baseSalary"), filter.getMinBaseSalary()));
        }

        if (filter.getMaxBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("baseSalary"), filter.getMaxBaseSalary()));
        }

        if (filter.getStatus() != null && !filter.getStatus().isBlank()) {
            String like = "%" + filter.getStatus().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("status")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(Employee entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(Employee existing, EmployeeUpdateVM dto) {

    }


}
