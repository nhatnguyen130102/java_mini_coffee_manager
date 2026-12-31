package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.WorkShift;
import com.example.demo.repository.WorkShiftRepository;
import com.example.demo.service.WorkShiftService;
import com.example.demo.viewModel.workShiftVM.WorkShiftFilterVM;
import com.example.demo.viewModel.workShiftVM.WorkShiftCreateVM;
import com.example.demo.viewModel.workShiftVM.WorkShiftUpdateVM;
import com.example.demo.viewModel.workShiftVM.WorkShiftResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/work-shifts")
@Tag(name = "WorkShift")
public class WorkShiftController extends BaseController<
        WorkShift, WorkShiftFilterVM, WorkShiftRepository,
        WorkShiftCreateVM, WorkShiftUpdateVM, WorkShiftResponseVM, WorkShiftService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "name",
            "startTime",
            "endTime",
            "breakMinutes",
            "shiftAllowance",
            "description",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public WorkShiftController(WorkShiftService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'WORK_SHIFT', 'VIEW')")
    public ResponseEntity<ApiResponse<List<WorkShiftResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject WorkShiftFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'WORK_SHIFT', 'VIEW')")
    public ResponseEntity<ApiResponse<WorkShiftResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'WORK_SHIFT', 'CREATE')")
    public ResponseEntity<ApiResponse<WorkShiftResponseVM>> create(
            @Valid @RequestBody WorkShiftCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'WORK_SHIFT', 'UPDATE')")
    public ResponseEntity<ApiResponse<WorkShiftResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody WorkShiftUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'WORK_SHIFT', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
