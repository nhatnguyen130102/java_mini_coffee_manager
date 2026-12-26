package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.SysFile;
import com.example.demo.repository.SysFileRepository;
import com.example.demo.service.SysFileService;
import com.example.demo.viewModel.sysFileVM.SysFileFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/idx-sys-file-name")
@Tag(name = "SysFile")
public class SysFileController
        extends BaseController<SysFile, SysFileFilter, SysFileRepository, SysFileService> {

    public SysFileController(SysFileService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SYS_FILE', 'VIEW')")
    public ResponseEntity<ApiResponse<List<SysFile>>> getAllSysFiles(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject SysFileFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SYS_FILE', 'VIEW')")
    public ResponseEntity<ApiResponse<SysFile>> getSysFileById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SYS_FILE', 'CREATE')")
    public ResponseEntity<ApiResponse<SysFile>> createSysFile(@Valid @RequestBody SysFile body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SYS_FILE', 'UPDATE')")
    public ResponseEntity<ApiResponse<SysFile>> updateSysFile(
            @PathVariable Long id,
            @Valid @RequestBody SysFile body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SYS_FILE', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteSysFile(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
