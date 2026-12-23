package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.EmployeeNotification;
import com.example.demo.repository.EmployeeNotificationRepository;
import com.example.demo.service.EmployeeNotificationService;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/employee-notifications")
@Tag(name = "EmployeeNotification")
public class EmployeeNotificationController
        extends BaseController<EmployeeNotification, EmployeeNotificationFilter, EmployeeNotificationRepository, EmployeeNotificationService> {

    public EmployeeNotificationController(EmployeeNotificationService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_NOTIFICATION', 'VIEW')")
    public ResponseEntity<ApiResponse<List<EmployeeNotification>>> getAllEmployeeNotifications(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject EmployeeNotificationFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_NOTIFICATION', 'VIEW')")
    public ResponseEntity<ApiResponse<EmployeeNotification>> getEmployeeNotificationById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_NOTIFICATION', 'CREATE')")
    public ResponseEntity<ApiResponse<EmployeeNotification>> createEmployeeNotification(@Valid @RequestBody EmployeeNotification body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_NOTIFICATION', 'UPDATE')")
    public ResponseEntity<ApiResponse<EmployeeNotification>> updateEmployeeNotification(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeNotification body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_NOTIFICATION', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteEmployeeNotification(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
