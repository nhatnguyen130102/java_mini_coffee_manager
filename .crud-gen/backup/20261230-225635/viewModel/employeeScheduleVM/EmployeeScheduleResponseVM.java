package com.example.demo.viewModel.employeeScheduleVM;

import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeScheduleResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private Long employeeId;
    private Long workShiftId;
    private LocalDate workDate;
    private String status;
    private String note;
}
