package com.example.demo.viewModel.workShiftVM;

import java.math.BigDecimal;
import java.time.LocalTime;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class WorkShiftFilterVM extends BaseFilterVM {
    private String name;
    private LocalTime startTimeFrom;
    private LocalTime startTimeTo;
    private LocalTime endTimeFrom;
    private LocalTime endTimeTo;
    private Integer minBreakMinutes;
    private Integer maxBreakMinutes;
    private BigDecimal minShiftAllowance;
    private BigDecimal maxShiftAllowance;
    private String description;
}
