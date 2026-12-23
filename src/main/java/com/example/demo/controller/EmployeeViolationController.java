package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.EmployeeViolation;
import com.example.demo.repository.EmployeeViolationRepository;
import com.example.demo.service.EmployeeViolationService;
import com.example.demo.viewModel.employeeViolationVM.EmployeeViolationFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/employee-violations")
@Tag(name = "EmployeeViolation")
public class EmployeeViolationController
        extends BaseController<EmployeeViolation, EmployeeViolationFilter, EmployeeViolationRepository, EmployeeViolationService> {

    public EmployeeViolationController(EmployeeViolationService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_VIOLATION', 'VIEW')")
    public ResponseEntity<ApiResponse<List<EmployeeViolation>>> getAllEmployeeViolations(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject EmployeeViolationFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_VIOLATION', 'VIEW')")
    public ResponseEntity<ApiResponse<EmployeeViolation>> getEmployeeViolationById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_VIOLATION', 'CREATE')")
    public ResponseEntity<ApiResponse<EmployeeViolation>> createEmployeeViolation(@Valid @RequestBody EmployeeViolation body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_VIOLATION', 'UPDATE')")
    public ResponseEntity<ApiResponse<EmployeeViolation>> updateEmployeeViolation(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeViolation body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_VIOLATION', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteEmployeeViolation(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
