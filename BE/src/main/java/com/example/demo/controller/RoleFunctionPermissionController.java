package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.RoleFunctionPermission;
import com.example.demo.repository.RoleFunctionPermissionRepository;
import com.example.demo.service.RoleFunctionPermissionService;
import com.example.demo.viewModel.roleFunctionPermissionVM.RoleFunctionPermissionFilterVM;
import com.example.demo.viewModel.roleFunctionPermissionVM.RoleFunctionPermissionCreateVM;
import com.example.demo.viewModel.roleFunctionPermissionVM.RoleFunctionPermissionUpdateVM;
import com.example.demo.viewModel.roleFunctionPermissionVM.RoleFunctionPermissionResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/uk-role-function-permission")
@Tag(name = "RoleFunctionPermission")
public class RoleFunctionPermissionController extends BaseController<
        RoleFunctionPermission, RoleFunctionPermissionFilterVM, RoleFunctionPermissionRepository,
        RoleFunctionPermissionCreateVM, RoleFunctionPermissionUpdateVM, RoleFunctionPermissionResponseVM, RoleFunctionPermissionService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public RoleFunctionPermissionController(RoleFunctionPermissionService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ROLE_FUNCTION_PERMISSION', 'VIEW')")
    public ResponseEntity<ApiResponse<List<RoleFunctionPermissionResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject RoleFunctionPermissionFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ROLE_FUNCTION_PERMISSION', 'VIEW')")
    public ResponseEntity<ApiResponse<RoleFunctionPermissionResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ROLE_FUNCTION_PERMISSION', 'CREATE')")
    public ResponseEntity<ApiResponse<RoleFunctionPermissionResponseVM>> create(
            @Valid @RequestBody RoleFunctionPermissionCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ROLE_FUNCTION_PERMISSION', 'UPDATE')")
    public ResponseEntity<ApiResponse<RoleFunctionPermissionResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody RoleFunctionPermissionUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ROLE_FUNCTION_PERMISSION', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
