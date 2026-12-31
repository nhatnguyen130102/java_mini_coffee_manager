
package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Role;
import com.example.demo.repository.RoleRepository;
import com.example.demo.service.RoleService;
import com.example.demo.viewModel.roleVM.RoleCreateVM;
import com.example.demo.viewModel.roleVM.RoleFilterVM;
import com.example.demo.viewModel.roleVM.RoleResponseVM;
import com.example.demo.viewModel.roleVM.RoleUpdateVM;
import com.example.demo.viewModel.roleVM.UpdateRolePermissionsRequest;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/roles")
@Tag(name = "Role")
public class RoleController extends
        BaseController<Role, RoleFilterVM, RoleRepository, RoleCreateVM, RoleUpdateVM, RoleResponseVM, RoleService> {

    public RoleController(RoleService service) {
        super(service);
    }

    // =========================
    // GET ALL
    // =========================

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ROLE', 'VIEW')")
    public ResponseEntity<ApiResponse<List<RoleResponseVM>>> getAllRoles(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject RoleFilterVM filter) {

        return doGetAll(page, pageSize, filter);
    }

    // =========================
    // GET BY ID
    // =========================

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ROLE', 'VIEW')")
    public ResponseEntity<ApiResponse<RoleResponseVM>> getRoleById(
            @PathVariable Long id) {

        return doGetById(id);
    }

    // =========================
    // CREATE
    // =========================

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ROLE', 'CREATE')")
    public ResponseEntity<ApiResponse<RoleResponseVM>> createRole(
            @Valid @RequestBody RoleCreateVM body) {

        RoleResponseVM created = service.create(body);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Tạo Role thành công",
                        created));
    }

    // =========================
    // UPDATE
    // =========================

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ROLE', 'UPDATE')")
    public ResponseEntity<ApiResponse<RoleResponseVM>> updateRole(
            @PathVariable Long id,
            @Valid @RequestBody RoleUpdateVM body) {

        return doUpdate(id, body);
    }

    // =========================
    // DELETE
    // =========================

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ROLE', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteRole(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {

        return doDelete(id, soft);
    }

    // =========================
    // UPDATE PERMISSIONS
    // =========================

    @PutMapping("/{id}/permissions")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ROLE', 'UPDATE')")
    public ResponseEntity<ApiResponse<RoleResponseVM>> updatePermissions(
            @PathVariable Long id,
            @Valid @RequestBody UpdateRolePermissionsRequest request) {

        RoleResponseVM updatedRole = service.updatePermissions(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Cập nhật phân quyền thành công",
                        updatedRole));
    }
}
