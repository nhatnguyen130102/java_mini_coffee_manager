package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.AttendanceRecord;
import com.example.demo.mapper.AttendanceRecordMapper;
import com.example.demo.repository.AttendanceRecordRepository;
import com.example.demo.service.iService.IAttendanceRecordService;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordFilterVM;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordCreateVM;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordUpdateVM;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordResponseVM;

@Service
public class AttendanceRecordService extends BaseService<
        AttendanceRecord, AttendanceRecordFilterVM, AttendanceRecordRepository,
        AttendanceRecordCreateVM, AttendanceRecordUpdateVM, AttendanceRecordResponseVM>
        implements IAttendanceRecordService {

    private final AttendanceRecordMapper mapper;

    public AttendanceRecordService(AttendanceRecordRepository repository,
            CodeGenerator codeGenerator, AttendanceRecordMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected AttendanceRecord toEntity(AttendanceRecordCreateVM dto) {
        AttendanceRecord entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'employee' from dto.getEmployeeId() and assign it to entity.
        // TODO: Resolve relation 'schedule' from dto.getScheduleId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(AttendanceRecord existing, AttendanceRecordUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getEmployeeId() != null, load Employee and assign it to existing.setEmployee(...).
        // TODO: If dto.getScheduleId() != null, load EmployeeSchedule and assign it to existing.setSchedule(...).
    }

    @Override
    protected AttendanceRecordResponseVM toResponse(AttendanceRecord entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.ATTENDANCE_RECORD;
    }

    @Override
    protected Specification<AttendanceRecord> buildCustomSpec(AttendanceRecordFilterVM filter) {
        Specification<AttendanceRecord> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getScheduleId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("schedule").get("id"), filter.getScheduleId()));
        }

        if (filter.getWorkDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("workDate"), filter.getWorkDateFrom()));
        }

        if (filter.getWorkDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("workDate"), filter.getWorkDateTo()));
        }

        if (filter.getCheckInTimeFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("checkInTime"), filter.getCheckInTimeFrom()));
        }

        if (filter.getCheckInTimeTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("checkInTime"), filter.getCheckInTimeTo()));
        }

        if (filter.getCheckOutTimeFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("checkOutTime"), filter.getCheckOutTimeFrom()));
        }

        if (filter.getCheckOutTimeTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("checkOutTime"), filter.getCheckOutTimeTo()));
        }

        if (filter.getMinLateMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("lateMinutes"), filter.getMinLateMinutes()));
        }

        if (filter.getMaxLateMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("lateMinutes"), filter.getMaxLateMinutes()));
        }

        if (filter.getMinEarlyLeaveMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("earlyLeaveMinutes"), filter.getMinEarlyLeaveMinutes()));
        }

        if (filter.getMaxEarlyLeaveMinutes() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("earlyLeaveMinutes"), filter.getMaxEarlyLeaveMinutes()));
        }

        if (filter.getMinOvertimeHours() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("overtimeHours"), filter.getMinOvertimeHours()));
        }

        if (filter.getMaxOvertimeHours() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("overtimeHours"), filter.getMaxOvertimeHours()));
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

    @Override
    protected void beforeCreate(AttendanceRecord entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(AttendanceRecord existing, AttendanceRecordUpdateVM dto) {

    }


}
