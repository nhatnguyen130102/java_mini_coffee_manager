package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.EmployeeReward;
import com.example.demo.repository.EmployeeRewardRepository;
import com.example.demo.service.EmployeeRewardService;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardFilterVM;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardCreateVM;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardUpdateVM;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/employee-rewards")
@Tag(name = "EmployeeReward")
public class EmployeeRewardController extends BaseController<
        EmployeeReward, EmployeeRewardFilterVM, EmployeeRewardRepository,
        EmployeeRewardCreateVM, EmployeeRewardUpdateVM, EmployeeRewardResponseVM, EmployeeRewardService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "rewardDate",
            "rewardType",
            "rewardAmount",
            "description",
            "status",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public EmployeeRewardController(EmployeeRewardService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_REWARD', 'VIEW')")
    public ResponseEntity<ApiResponse<List<EmployeeRewardResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject EmployeeRewardFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_REWARD', 'VIEW')")
    public ResponseEntity<ApiResponse<EmployeeRewardResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_REWARD', 'CREATE')")
    public ResponseEntity<ApiResponse<EmployeeRewardResponseVM>> create(
            @Valid @RequestBody EmployeeRewardCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_REWARD', 'UPDATE')")
    public ResponseEntity<ApiResponse<EmployeeRewardResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody EmployeeRewardUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'EMPLOYEE_REWARD', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
