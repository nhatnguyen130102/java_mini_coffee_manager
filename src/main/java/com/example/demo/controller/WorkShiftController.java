package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.WorkShift;
import com.example.demo.repository.WorkShiftRepository;
import com.example.demo.service.WorkShiftService;
import com.example.demo.viewModel.workShiftVM.WorkShiftFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/work-shifts")
@Tag(name = "WorkShift")
public class WorkShiftController
        extends BaseController<WorkShift, WorkShiftFilter, WorkShiftRepository, WorkShiftService> {

    public WorkShiftController(WorkShiftService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'WORK_SHIFT', 'VIEW')")
    public ResponseEntity<ApiResponse<List<WorkShift>>> getAllWorkShifts(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject WorkShiftFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'WORK_SHIFT', 'VIEW')")
    public ResponseEntity<ApiResponse<WorkShift>> getWorkShiftById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'WORK_SHIFT', 'CREATE')")
    public ResponseEntity<ApiResponse<WorkShift>> createWorkShift(@Valid @RequestBody WorkShift body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'WORK_SHIFT', 'UPDATE')")
    public ResponseEntity<ApiResponse<WorkShift>> updateWorkShift(
            @PathVariable Long id,
            @Valid @RequestBody WorkShift body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'WORK_SHIFT', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteWorkShift(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
