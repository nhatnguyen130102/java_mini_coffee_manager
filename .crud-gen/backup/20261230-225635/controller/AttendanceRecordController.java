package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.AttendanceRecord;
import com.example.demo.repository.AttendanceRecordRepository;
import com.example.demo.service.AttendanceRecordService;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordFilterVM;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordCreateVM;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordUpdateVM;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/attendance-records")
@Tag(name = "AttendanceRecord")
public class AttendanceRecordController extends
        BaseController<AttendanceRecord, AttendanceRecordFilterVM, AttendanceRecordRepository, AttendanceRecordCreateVM, AttendanceRecordUpdateVM, AttendanceRecordResponseVM, AttendanceRecordService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "workDate",
            "checkInTime",
            "checkOutTime",
            "lateMinutes",
            "earlyLeaveMinutes",
            "overtimeHours",
            "status",
            "note",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public AttendanceRecordController(AttendanceRecordService service) {
        super(service);
    }

    @Override
    protected Set<String> getAllowedSortFields() {
        return ALLOWED_SORT_FIELDS;
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ATTENDANCE_RECORD', 'VIEW')")
    public ResponseEntity<ApiResponse<List<AttendanceRecordResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject AttendanceRecordFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ATTENDANCE_RECORD', 'VIEW')")
    public ResponseEntity<ApiResponse<AttendanceRecordResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ATTENDANCE_RECORD', 'CREATE')")
    public ResponseEntity<ApiResponse<AttendanceRecordResponseVM>> create(
            @Valid @RequestBody AttendanceRecordCreateVM body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ATTENDANCE_RECORD', 'UPDATE')")
    public ResponseEntity<ApiResponse<AttendanceRecordResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody AttendanceRecordUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ATTENDANCE_RECORD', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
