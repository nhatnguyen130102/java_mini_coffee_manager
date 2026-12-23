package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Employee;
import com.example.demo.repository.EmployeeRepository;
import com.example.demo.service.iService.IEmployeeService;
import com.example.demo.viewModel.employeeVM.EmployeeFilter;

@Service
public class EmployeeService extends BaseService<Employee, EmployeeFilter, EmployeeRepository>
        implements IEmployeeService {

    public EmployeeService(EmployeeRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.EMPLOYEE;
    }

    @Override
    protected Specification<Employee> buildCustomSpec(EmployeeFilter filter) {
        Specification<Employee> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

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
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("hireDate"), filter.getHireDateFrom()));
        }

        if (filter.getHireDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("hireDate"), filter.getHireDateTo()));
        }

        if (filter.getTerminationDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("terminationDate"), filter.getTerminationDateFrom()));
        }

        if (filter.getTerminationDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("terminationDate"), filter.getTerminationDateTo()));
        }

        if (filter.getSalaryType() != null && !filter.getSalaryType().isBlank()) {
            String like = "%" + filter.getSalaryType().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("salaryType")), like));
        }

        if (filter.getMinBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("baseSalary"), filter.getMinBaseSalary()));
        }

        if (filter.getMaxBaseSalary() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("baseSalary"), filter.getMaxBaseSalary()));
        }

        if (filter.getStatus() != null && !filter.getStatus().isBlank()) {
            String like = "%" + filter.getStatus().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("status")), like));
        }

        return spec;
    }
}
