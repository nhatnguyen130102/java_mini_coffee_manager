package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Notification;
import com.example.demo.mapper.NotificationMapper;
import com.example.demo.repository.NotificationRepository;
import com.example.demo.service.iService.INotificationService;
import com.example.demo.viewModel.notificationVM.NotificationFilterVM;
import com.example.demo.viewModel.notificationVM.NotificationCreateVM;
import com.example.demo.viewModel.notificationVM.NotificationUpdateVM;
import com.example.demo.viewModel.notificationVM.NotificationResponseVM;

@Service
public class NotificationService extends BaseService<
        Notification, NotificationFilterVM, NotificationRepository,
        NotificationCreateVM, NotificationUpdateVM, NotificationResponseVM>
        implements INotificationService {

    private final NotificationMapper mapper;

    public NotificationService(NotificationRepository repository,
            CodeGenerator codeGenerator, NotificationMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected Notification toEntity(NotificationCreateVM dto) {
        Notification entity = mapper.toEntity(dto);

        return entity;
    }

    @Override
    protected void updateEntity(Notification existing, NotificationUpdateVM dto) {
        mapper.updateEntity(dto, existing);

    }

    @Override
    protected NotificationResponseVM toResponse(Notification entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.NOTIFICATION;
    }

    @Override
    protected Specification<Notification> buildCustomSpec(NotificationFilterVM filter) {
        Specification<Notification> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getTitle() != null && !filter.getTitle().isBlank()) {
            String like = "%" + filter.getTitle().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("title")), like));
        }

        if (filter.getContent() != null && !filter.getContent().isBlank()) {
            String like = "%" + filter.getContent().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("content")), like));
        }

        if (filter.getType() != null && !filter.getType().isBlank()) {
            String like = "%" + filter.getType().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("type")), like));
        }

        if (filter.getReferenceId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("referenceId"), filter.getReferenceId()));
        }

        if (filter.getPublishedAtFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("publishedAt"), filter.getPublishedAtFrom()));
        }

        if (filter.getPublishedAtTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("publishedAt"), filter.getPublishedAtTo()));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(Notification entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(Notification existing, NotificationUpdateVM dto) {

    }


}
