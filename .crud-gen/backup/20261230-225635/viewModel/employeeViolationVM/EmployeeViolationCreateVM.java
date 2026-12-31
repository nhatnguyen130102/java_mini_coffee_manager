package com.example.demo.viewModel.employeeViolationVM;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeViolationCreateVM {
    private Long employeeId;
    private LocalDate violationDate;
    private String violationType;
    private BigDecimal penaltyAmount;
    private String description;
    private String status;
}
