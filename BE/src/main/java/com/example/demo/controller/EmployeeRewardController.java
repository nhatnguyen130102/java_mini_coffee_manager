package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.EmployeeReward;
import com.example.demo.repository.EmployeeRewardRepository;
import com.example.demo.service.EmployeeRewardService;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/employee-rewards")
@Tag(name = "EmployeeReward")
public class EmployeeRewardController
        extends BaseController<EmployeeReward, EmployeeRewardFilter, EmployeeRewardRepository, EmployeeRewardService> {

    public EmployeeRewardController(EmployeeRewardService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_REWARD', 'VIEW')")
    public ResponseEntity<ApiResponse<List<EmployeeReward>>> getAllEmployeeRewards(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject EmployeeRewardFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_REWARD', 'VIEW')")
    public ResponseEntity<ApiResponse<EmployeeReward>> getEmployeeRewardById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_REWARD', 'CREATE')")
    public ResponseEntity<ApiResponse<EmployeeReward>> createEmployeeReward(@Valid @RequestBody EmployeeReward body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_REWARD', 'UPDATE')")
    public ResponseEntity<ApiResponse<EmployeeReward>> updateEmployeeReward(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeReward body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'EMPLOYEE_REWARD', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteEmployeeReward(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
