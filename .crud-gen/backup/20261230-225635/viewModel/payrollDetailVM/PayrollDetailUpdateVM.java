package com.example.demo.viewModel.payrollDetailVM;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PayrollDetailUpdateVM {
    private Long payrollId;
    private Long employeeId;
    private BigDecimal workDays;
    private BigDecimal overtimeHours;
    private BigDecimal baseSalary;
    private BigDecimal allowance;
    private BigDecimal overtimePay;
    private BigDecimal rewardAmount;
    private BigDecimal violationDeduction;
    private BigDecimal insuranceDeduction;
    private BigDecimal grossSalary;
    private BigDecimal netSalary;
    private String note;
}
