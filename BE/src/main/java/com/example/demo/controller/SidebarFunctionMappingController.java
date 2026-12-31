package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.SidebarFunctionMapping;
import com.example.demo.repository.SidebarFunctionMappingRepository;
import com.example.demo.service.SidebarFunctionMappingService;
import com.example.demo.viewModel.sidebarFunctionMappingVM.SidebarFunctionMappingFilterVM;
import com.example.demo.viewModel.sidebarFunctionMappingVM.FunctionMappingDTO;
import com.example.demo.viewModel.sidebarFunctionMappingVM.SidebarFunctionMappingCreateVM;
import com.example.demo.viewModel.sidebarFunctionMappingVM.SidebarFunctionMappingUpdateVM;
import com.example.demo.viewModel.sidebarFunctionMappingVM.SidebarFunctionMappingResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/sidebar-function-mappings")
@Tag(name = "SidebarFunctionMapping")
public class SidebarFunctionMappingController extends
        BaseController<SidebarFunctionMapping, SidebarFunctionMappingFilterVM, SidebarFunctionMappingRepository, SidebarFunctionMappingCreateVM, SidebarFunctionMappingUpdateVM, SidebarFunctionMappingResponseVM, SidebarFunctionMappingService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "sidebarCode",
            "action",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public SidebarFunctionMappingController(SidebarFunctionMappingService service) {
        super(service);
    }

    @Override
    protected Set<String> getAllowedSortFields() {
        return ALLOWED_SORT_FIELDS;
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SIDEBAR_FUNCTION_MAPPING', 'VIEW')")
    public ResponseEntity<ApiResponse<List<SidebarFunctionMappingResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject SidebarFunctionMappingFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SIDEBAR_FUNCTION_MAPPING', 'VIEW')")
    public ResponseEntity<ApiResponse<SidebarFunctionMappingResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SIDEBAR_FUNCTION_MAPPING', 'CREATE')")
    public ResponseEntity<ApiResponse<SidebarFunctionMappingResponseVM>> create(
            @Valid @RequestBody SidebarFunctionMappingCreateVM body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SIDEBAR_FUNCTION_MAPPING', 'UPDATE')")
    public ResponseEntity<ApiResponse<SidebarFunctionMappingResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody SidebarFunctionMappingUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SIDEBAR_FUNCTION_MAPPING', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }

    @GetMapping("/grouped")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SIDEBAR_FUNCTION_MAPPING', 'VIEW')")
    public ResponseEntity<ApiResponse<List<FunctionMappingDTO>>> getAllGrouped() {
        return ResponseEntity.ok(ApiResponse.success(
                "Lấy danh sách cấu hình API thành công",
                service.getAllGrouped()));
    }

    @PutMapping("/save")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SIDEBAR_FUNCTION_MAPPING', 'UPDATE')")
    public ResponseEntity<ApiResponse<FunctionMappingDTO>> saveMappings(
            @Valid @RequestBody FunctionMappingDTO request) {
        return ResponseEntity.ok(ApiResponse.success(
                "Lưu cấu hình API thành công",
                service.saveMappings(request)));
    }

    // @DeleteMapping("/{id}")
    // @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SIDEBAR_FUNCTION_MAPPING', 'DELETE')")
    // public ResponseEntity<ApiResponse<Void>> deleteSidebarFunctionMapping(
    //         @PathVariable Long id,
    //         @RequestParam(defaultValue = "true") boolean soft) {
    //     return doDelete(id, soft);
    // }
}
