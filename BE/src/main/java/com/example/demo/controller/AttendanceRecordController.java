package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.AttendanceRecord;
import com.example.demo.repository.AttendanceRecordRepository;
import com.example.demo.service.AttendanceRecordService;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/attendance-records")
@Tag(name = "AttendanceRecord")
public class AttendanceRecordController
        extends BaseController<AttendanceRecord, AttendanceRecordFilter, AttendanceRecordRepository, AttendanceRecordService> {

    public AttendanceRecordController(AttendanceRecordService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ATTENDANCE_RECORD', 'VIEW')")
    public ResponseEntity<ApiResponse<List<AttendanceRecord>>> getAllAttendanceRecords(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject AttendanceRecordFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ATTENDANCE_RECORD', 'VIEW')")
    public ResponseEntity<ApiResponse<AttendanceRecord>> getAttendanceRecordById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ATTENDANCE_RECORD', 'CREATE')")
    public ResponseEntity<ApiResponse<AttendanceRecord>> createAttendanceRecord(@Valid @RequestBody AttendanceRecord body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ATTENDANCE_RECORD', 'UPDATE')")
    public ResponseEntity<ApiResponse<AttendanceRecord>> updateAttendanceRecord(
            @PathVariable Long id,
            @Valid @RequestBody AttendanceRecord body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ATTENDANCE_RECORD', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteAttendanceRecord(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
