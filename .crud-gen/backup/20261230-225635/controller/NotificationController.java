package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Notification;
import com.example.demo.repository.NotificationRepository;
import com.example.demo.service.NotificationService;
import com.example.demo.viewModel.notificationVM.NotificationFilterVM;
import com.example.demo.viewModel.notificationVM.NotificationCreateVM;
import com.example.demo.viewModel.notificationVM.NotificationUpdateVM;
import com.example.demo.viewModel.notificationVM.NotificationResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/notifications")
@Tag(name = "Notification")
public class NotificationController extends BaseController<
        Notification, NotificationFilterVM, NotificationRepository,
        NotificationCreateVM, NotificationUpdateVM, NotificationResponseVM, NotificationService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "title",
            "content",
            "type",
            "referenceId",
            "publishedAt",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public NotificationController(NotificationService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'NOTIFICATION', 'VIEW')")
    public ResponseEntity<ApiResponse<List<NotificationResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject NotificationFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'NOTIFICATION', 'VIEW')")
    public ResponseEntity<ApiResponse<NotificationResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'NOTIFICATION', 'CREATE')")
    public ResponseEntity<ApiResponse<NotificationResponseVM>> create(
            @Valid @RequestBody NotificationCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'NOTIFICATION', 'UPDATE')")
    public ResponseEntity<ApiResponse<NotificationResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody NotificationUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'NOTIFICATION', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
