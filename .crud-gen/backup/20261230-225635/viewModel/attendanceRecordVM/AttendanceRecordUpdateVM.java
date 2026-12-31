package com.example.demo.viewModel.attendanceRecordVM;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AttendanceRecordUpdateVM {
    private Long employeeId;
    private Long scheduleId;
    private LocalDate workDate;
    private LocalDateTime checkInTime;
    private LocalDateTime checkOutTime;
    private Integer lateMinutes;
    private Integer earlyLeaveMinutes;
    private BigDecimal overtimeHours;
    private String status;
    private String note;
}
