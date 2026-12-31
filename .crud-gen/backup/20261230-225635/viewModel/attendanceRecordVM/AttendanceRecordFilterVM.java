package com.example.demo.viewModel.attendanceRecordVM;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AttendanceRecordFilterVM extends BaseFilterVM {
    private Long employeeId;
    private Long scheduleId;
    private LocalDate workDateFrom;
    private LocalDate workDateTo;
    private LocalDateTime checkInTimeFrom;
    private LocalDateTime checkInTimeTo;
    private LocalDateTime checkOutTimeFrom;
    private LocalDateTime checkOutTimeTo;
    private Integer minLateMinutes;
    private Integer maxLateMinutes;
    private Integer minEarlyLeaveMinutes;
    private Integer maxEarlyLeaveMinutes;
    private BigDecimal minOvertimeHours;
    private BigDecimal maxOvertimeHours;
    private String status;
    private String note;
}
