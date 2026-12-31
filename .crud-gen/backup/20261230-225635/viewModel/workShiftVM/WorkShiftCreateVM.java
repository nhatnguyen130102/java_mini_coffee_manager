package com.example.demo.viewModel.workShiftVM;

import java.math.BigDecimal;
import java.time.LocalTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class WorkShiftCreateVM {
    private String name;
    private LocalTime startTime;
    private LocalTime endTime;
    private Integer breakMinutes;
    private BigDecimal shiftAllowance;
    private String description;
}
