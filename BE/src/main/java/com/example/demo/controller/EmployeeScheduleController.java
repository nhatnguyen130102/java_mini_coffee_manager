package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.EmployeeSchedule;
import com.example.demo.repository.EmployeeScheduleRepository;
import com.example.demo.service.EmployeeScheduleService;
import com.example.demo.viewModel.employeeScheduleVM.EmployeeScheduleFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/employee-schedules")
@Tag(name = "EmployeeSchedule")
public class EmployeeScheduleController
        extends BaseController<EmployeeSchedule, EmployeeScheduleFilter, EmployeeScheduleRepository, EmployeeScheduleService> {

    public EmployeeScheduleController(EmployeeScheduleService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_SCHEDULE', 'VIEW')")
    public ResponseEntity<ApiResponse<List<EmployeeSchedule>>> getAllEmployeeSchedules(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject EmployeeScheduleFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_SCHEDULE', 'VIEW')")
    public ResponseEntity<ApiResponse<EmployeeSchedule>> getEmployeeScheduleById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_SCHEDULE', 'CREATE')")
    public ResponseEntity<ApiResponse<EmployeeSchedule>> createEmployeeSchedule(@Valid @RequestBody EmployeeSchedule body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_SCHEDULE', 'UPDATE')")
    public ResponseEntity<ApiResponse<EmployeeSchedule>> updateEmployeeSchedule(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeSchedule body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_SCHEDULE', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteEmployeeSchedule(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
