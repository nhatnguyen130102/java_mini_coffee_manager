package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.SysFunction;
import com.example.demo.repository.SysFunctionRepository;
import com.example.demo.service.SysFunctionService;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionFilterVM;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionCreateVM;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionUpdateVM;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/idx-sys-function-module")
@Tag(name = "SysFunction")
public class SysFunctionController extends BaseController<
        SysFunction, SysFunctionFilterVM, SysFunctionRepository,
        SysFunctionCreateVM, SysFunctionUpdateVM, SysFunctionResponseVM, SysFunctionService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "name",
            "description",
            "apiPath",
            "httpMethod",
            "module",
            "permission",
            "publicApi",
            "controllerName",
            "methodName",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public SysFunctionController(SysFunctionService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SYS_FUNCTION', 'VIEW')")
    public ResponseEntity<ApiResponse<List<SysFunctionResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject SysFunctionFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SYS_FUNCTION', 'VIEW')")
    public ResponseEntity<ApiResponse<SysFunctionResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SYS_FUNCTION', 'CREATE')")
    public ResponseEntity<ApiResponse<SysFunctionResponseVM>> create(
            @Valid @RequestBody SysFunctionCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SYS_FUNCTION', 'UPDATE')")
    public ResponseEntity<ApiResponse<SysFunctionResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody SysFunctionUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SYS_FUNCTION', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
