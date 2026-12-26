package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.SysFunction;
import com.example.demo.repository.SysFunctionRepository;
import com.example.demo.service.SysFunctionService;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/idx-sys-function-module")
@Tag(name = "SysFunction")
public class SysFunctionController
        extends BaseController<SysFunction, SysFunctionFilter, SysFunctionRepository, SysFunctionService> {

    public SysFunctionController(SysFunctionService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SYS_FUNCTION', 'VIEW')")
    public ResponseEntity<ApiResponse<List<SysFunction>>> getAllSysFunctions(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject SysFunctionFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SYS_FUNCTION', 'VIEW')")
    public ResponseEntity<ApiResponse<SysFunction>> getSysFunctionById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SYS_FUNCTION', 'CREATE')")
    public ResponseEntity<ApiResponse<SysFunction>> createSysFunction(@Valid @RequestBody SysFunction body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SYS_FUNCTION', 'UPDATE')")
    public ResponseEntity<ApiResponse<SysFunction>> updateSysFunction(
            @PathVariable Long id,
            @Valid @RequestBody SysFunction body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SYS_FUNCTION', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteSysFunction(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }

    @PostMapping("/sync")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SYS_FUNCTION', 'POST')")
    public ResponseEntity<?> sync() {

        int total = service.syncFunctions();
        return ResponseEntity.ok(ApiResponse.success("Đồng bộ API thành công", total));
    }
}
