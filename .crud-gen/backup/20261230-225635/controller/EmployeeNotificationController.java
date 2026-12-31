package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.EmployeeNotification;
import com.example.demo.repository.EmployeeNotificationRepository;
import com.example.demo.service.EmployeeNotificationService;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationFilterVM;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationCreateVM;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationUpdateVM;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/employee-notifications")
@Tag(name = "EmployeeNotification")
public class EmployeeNotificationController extends BaseController<
        EmployeeNotification, EmployeeNotificationFilterVM, EmployeeNotificationRepository,
        EmployeeNotificationCreateVM, EmployeeNotificationUpdateVM, EmployeeNotificationResponseVM, EmployeeNotificationService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "isRead",
            "readAt",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public EmployeeNotificationController(EmployeeNotificationService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_NOTIFICATION', 'VIEW')")
    public ResponseEntity<ApiResponse<List<EmployeeNotificationResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject EmployeeNotificationFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_NOTIFICATION', 'VIEW')")
    public ResponseEntity<ApiResponse<EmployeeNotificationResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_NOTIFICATION', 'CREATE')")
    public ResponseEntity<ApiResponse<EmployeeNotificationResponseVM>> create(
            @Valid @RequestBody EmployeeNotificationCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_NOTIFICATION', 'UPDATE')")
    public ResponseEntity<ApiResponse<EmployeeNotificationResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody EmployeeNotificationUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_NOTIFICATION', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
