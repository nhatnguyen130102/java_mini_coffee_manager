package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Notification;
import com.example.demo.repository.NotificationRepository;
import com.example.demo.service.NotificationService;
import com.example.demo.viewModel.notificationVM.NotificationFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/notifications")
@Tag(name = "Notification")
public class NotificationController
        extends BaseController<Notification, NotificationFilter, NotificationRepository, NotificationService> {

    public NotificationController(NotificationService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'NOTIFICATION', 'VIEW')")
    public ResponseEntity<ApiResponse<List<Notification>>> getAllNotifications(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject NotificationFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'NOTIFICATION', 'VIEW')")
    public ResponseEntity<ApiResponse<Notification>> getNotificationById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'NOTIFICATION', 'CREATE')")
    public ResponseEntity<ApiResponse<Notification>> createNotification(@Valid @RequestBody Notification body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'NOTIFICATION', 'UPDATE')")
    public ResponseEntity<ApiResponse<Notification>> updateNotification(
            @PathVariable Long id,
            @Valid @RequestBody Notification body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'NOTIFICATION', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteNotification(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
