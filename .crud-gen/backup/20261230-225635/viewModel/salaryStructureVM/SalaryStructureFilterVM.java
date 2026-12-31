package com.example.demo.viewModel.salaryStructureVM;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SalaryStructureFilterVM extends BaseFilterVM {
    private Long employeeId;
    private BigDecimal minBaseSalary;
    private BigDecimal maxBaseSalary;
    private BigDecimal minHourlyRate;
    private BigDecimal maxHourlyRate;
    private BigDecimal minOvertimeRate;
    private BigDecimal maxOvertimeRate;
    private BigDecimal minAllowance;
    private BigDecimal maxAllowance;
    private BigDecimal minInsuranceDeduction;
    private BigDecimal maxInsuranceDeduction;
    private LocalDate effectiveFromFrom;
    private LocalDate effectiveFromTo;
    private LocalDate effectiveToFrom;
    private LocalDate effectiveToTo;
}
