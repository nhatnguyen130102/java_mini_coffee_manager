package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.EmployeeNotification;
import com.example.demo.repository.EmployeeNotificationRepository;
import com.example.demo.service.iService.IEmployeeNotificationService;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationFilter;

@Service
public class EmployeeNotificationService extends BaseService<EmployeeNotification, EmployeeNotificationFilter, EmployeeNotificationRepository>
        implements IEmployeeNotificationService {

    public EmployeeNotificationService(EmployeeNotificationRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.EMPLOYEE_NOTIFICATION;
    }

    @Override
    protected Specification<EmployeeNotification> buildCustomSpec(EmployeeNotificationFilter filter) {
        Specification<EmployeeNotification> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getNotificationId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("notification").get("id"), filter.getNotificationId()));
        }

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getIsRead() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("isRead"), filter.getIsRead()));
        }

        if (filter.getReadAtFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("readAt"), filter.getReadAtFrom()));
        }

        if (filter.getReadAtTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("readAt"), filter.getReadAtTo()));
        }

        return spec;
    }
}
