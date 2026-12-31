package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.SysFile;
import com.example.demo.repository.SysFileRepository;
import com.example.demo.service.SysFileService;
import com.example.demo.viewModel.sysFileVM.SysFileFilterVM;
import com.example.demo.viewModel.sysFileVM.SysFileCreateVM;
import com.example.demo.viewModel.sysFileVM.SysFileUpdateVM;
import com.example.demo.viewModel.sysFileVM.SysFileResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/idx-sys-file-name")
@Tag(name = "SysFile")
public class SysFileController extends BaseController<
        SysFile, SysFileFilterVM, SysFileRepository,
        SysFileCreateVM, SysFileUpdateVM, SysFileResponseVM, SysFileService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "fileName",
            "storedName",
            "filePath",
            "fileType",
            "mimeType",
            "fileSize",
            "extension",
            "description",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public SysFileController(SysFileService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SYS_FILE', 'VIEW')")
    public ResponseEntity<ApiResponse<List<SysFileResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject SysFileFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SYS_FILE', 'VIEW')")
    public ResponseEntity<ApiResponse<SysFileResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SYS_FILE', 'CREATE')")
    public ResponseEntity<ApiResponse<SysFileResponseVM>> create(
            @Valid @RequestBody SysFileCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SYS_FILE', 'UPDATE')")
    public ResponseEntity<ApiResponse<SysFileResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody SysFileUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SYS_FILE', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
