package com.example.demo.viewModel.employeeScheduleVM;

import java.time.LocalDate;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeScheduleFilterVM extends BaseFilterVM {
    private Long employeeId;
    private Long workShiftId;
    private LocalDate workDateFrom;
    private LocalDate workDateTo;
    private String status;
    private String note;
}
