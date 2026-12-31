package com.example.demo.viewModel.employeeScheduleVM;

import java.time.LocalDate;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeScheduleCreateVM {
    private Long employeeId;
    private Long workShiftId;
    private LocalDate workDate;
    private String status;
    private String note;
}
