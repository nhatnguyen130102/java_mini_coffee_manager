package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.EmployeeSchedule;
import com.example.demo.repository.EmployeeScheduleRepository;
import com.example.demo.service.EmployeeScheduleService;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleFilterVM;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleCreateVM;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleUpdateVM;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/employee-schedules")
@Tag(name = "EmployeeSchedule")
public class EmployeeScheduleController extends BaseController<
        EmployeeSchedule, EmployeeScheduleFilterVM, EmployeeScheduleRepository,
        EmployeeScheduleCreateVM, EmployeeScheduleUpdateVM, EmployeeScheduleResponseVM, EmployeeScheduleService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "workDate",
            "status",
            "note",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public EmployeeScheduleController(EmployeeScheduleService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_SCHEDULE', 'VIEW')")
    public ResponseEntity<ApiResponse<List<EmployeeScheduleResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject EmployeeScheduleFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_SCHEDULE', 'VIEW')")
    public ResponseEntity<ApiResponse<EmployeeScheduleResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_SCHEDULE', 'CREATE')")
    public ResponseEntity<ApiResponse<EmployeeScheduleResponseVM>> create(
            @Valid @RequestBody EmployeeScheduleCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_SCHEDULE', 'UPDATE')")
    public ResponseEntity<ApiResponse<EmployeeScheduleResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody EmployeeScheduleUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_SCHEDULE', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
