package com.example.demo.viewModel.employeeViolationVM;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeViolationFilterVM extends BaseFilterVM {
    private Long employeeId;
    private LocalDate violationDateFrom;
    private LocalDate violationDateTo;
    private String violationType;
    private BigDecimal minPenaltyAmount;
    private BigDecimal maxPenaltyAmount;
    private String description;
    private String status;
}
