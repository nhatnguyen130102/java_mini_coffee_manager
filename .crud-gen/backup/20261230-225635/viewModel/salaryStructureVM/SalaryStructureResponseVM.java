package com.example.demo.viewModel.salaryStructureVM;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SalaryStructureResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private Long employeeId;
    private BigDecimal baseSalary;
    private BigDecimal hourlyRate;
    private BigDecimal overtimeRate;
    private BigDecimal allowance;
    private BigDecimal insuranceDeduction;
    private LocalDate effectiveFrom;
    private LocalDate effectiveTo;
}
