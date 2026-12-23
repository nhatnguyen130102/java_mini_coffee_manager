package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Notification;
import com.example.demo.repository.NotificationRepository;
import com.example.demo.service.iService.INotificationService;
import com.example.demo.viewModel.notificationVM.NotificationFilter;

@Service
public class NotificationService extends BaseService<Notification, NotificationFilter, NotificationRepository>
        implements INotificationService {

    public NotificationService(NotificationRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.NOTIFICATION;
    }

    @Override
    protected Specification<Notification> buildCustomSpec(NotificationFilter filter) {
        Specification<Notification> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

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
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("referenceId"), filter.getReferenceId()));
        }

        if (filter.getPublishedAtFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("publishedAt"), filter.getPublishedAtFrom()));
        }

        if (filter.getPublishedAtTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("publishedAt"), filter.getPublishedAtTo()));
        }

        return spec;
    }
}
