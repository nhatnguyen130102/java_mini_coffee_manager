package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.AttendanceRecord;
import com.example.demo.repository.AttendanceRecordRepository;
import com.example.demo.service.iService.IAttendanceRecordService;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordFilter;

@Service
public class AttendanceRecordService extends BaseService<AttendanceRecord, AttendanceRecordFilter, AttendanceRecordRepository>
        implements IAttendanceRecordService {

    public AttendanceRecordService(AttendanceRecordRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.ATTENDANCE_RECORD;
    }

    @Override
    protected Specification<AttendanceRecord> buildCustomSpec(AttendanceRecordFilter filter) {
        Specification<AttendanceRecord> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getScheduleId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("schedule").get("id"), filter.getScheduleId()));
        }

        if (filter.getWorkDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("workDate"), filter.getWorkDateFrom()));
        }

        if (filter.getWorkDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("workDate"), filter.getWorkDateTo()));
        }

        if (filter.getCheckInTimeFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("checkInTime"), filter.getCheckInTimeFrom()));
        }

        if (filter.getCheckInTimeTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("checkInTime"), filter.getCheckInTimeTo()));
        }

        if (filter.getCheckOutTimeFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("checkOutTime"), filter.getCheckOutTimeFrom()));
        }

        if (filter.getCheckOutTimeTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("checkOutTime"), filter.getCheckOutTimeTo()));
        }

        if (filter.getMinLateMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("lateMinutes"), filter.getMinLateMinutes()));
        }

        if (filter.getMaxLateMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("lateMinutes"), filter.getMaxLateMinutes()));
        }

        if (filter.getMinEarlyLeaveMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("earlyLeaveMinutes"), filter.getMinEarlyLeaveMinutes()));
        }

        if (filter.getMaxEarlyLeaveMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("earlyLeaveMinutes"), filter.getMaxEarlyLeaveMinutes()));
        }

        if (filter.getMinOvertimeHours() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("overtimeHours"), filter.getMinOvertimeHours()));
        }

        if (filter.getMaxOvertimeHours() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("overtimeHours"), filter.getMaxOvertimeHours()));
        }

        if (filter.getStatus() != null && !filter.getStatus().isBlank()) {
            String like = "%" + filter.getStatus().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("status")), like));
        }

        if (filter.getNote() != null && !filter.getNote().isBlank()) {
            String like = "%" + filter.getNote().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("note")), like));
        }

        return spec;
    }
}
