package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Role;
import com.example.demo.repository.RoleRepository;
import com.example.demo.service.RoleService;
import com.example.demo.viewModel.roleVM.RoleFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/roles")
@Tag(name = "Role")
public class RoleController
        extends BaseController<Role, RoleFilter, RoleRepository, RoleService> {

    public RoleController(RoleService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ROLE', 'VIEW')")
    public ResponseEntity<ApiResponse<List<Role>>> getAllRoles(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject RoleFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ROLE', 'VIEW')")
    public ResponseEntity<ApiResponse<Role>> getRoleById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ROLE', 'CREATE')")
    public ResponseEntity<ApiResponse<Role>> createRole(@Valid @RequestBody Role body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ROLE', 'UPDATE')")
    public ResponseEntity<ApiResponse<Role>> updateRole(
            @PathVariable Long id,
            @Valid @RequestBody Role body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ROLE', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteRole(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
