package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.EmployeeNotification;
import com.example.demo.mapper.EmployeeNotificationMapper;
import com.example.demo.repository.EmployeeNotificationRepository;
import com.example.demo.service.iService.IEmployeeNotificationService;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationFilterVM;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationCreateVM;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationUpdateVM;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationResponseVM;

@Service
public class EmployeeNotificationService extends BaseService<
        EmployeeNotification, EmployeeNotificationFilterVM, EmployeeNotificationRepository,
        EmployeeNotificationCreateVM, EmployeeNotificationUpdateVM, EmployeeNotificationResponseVM>
        implements IEmployeeNotificationService {

    private final EmployeeNotificationMapper mapper;

    public EmployeeNotificationService(EmployeeNotificationRepository repository,
            CodeGenerator codeGenerator, EmployeeNotificationMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected EmployeeNotification toEntity(EmployeeNotificationCreateVM dto) {
        EmployeeNotification entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'notification' from dto.getNotificationId() and assign it to entity.
        // TODO: Resolve relation 'employee' from dto.getEmployeeId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(EmployeeNotification existing, EmployeeNotificationUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getNotificationId() != null, load Notification and assign it to existing.setNotification(...).
        // TODO: If dto.getEmployeeId() != null, load Employee and assign it to existing.setEmployee(...).
    }

    @Override
    protected EmployeeNotificationResponseVM toResponse(EmployeeNotification entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.EMPLOYEE_NOTIFICATION;
    }

    @Override
    protected Specification<EmployeeNotification> buildCustomSpec(EmployeeNotificationFilterVM filter) {
        Specification<EmployeeNotification> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getNotificationId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("notification").get("id"), filter.getNotificationId()));
        }

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getIsRead() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("isRead"), filter.getIsRead()));
        }

        if (filter.getReadAtFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("readAt"), filter.getReadAtFrom()));
        }

        if (filter.getReadAtTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("readAt"), filter.getReadAtTo()));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(EmployeeNotification entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(EmployeeNotification existing, EmployeeNotificationUpdateVM dto) {

    }


}
