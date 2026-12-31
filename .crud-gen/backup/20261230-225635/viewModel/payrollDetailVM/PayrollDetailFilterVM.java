package com.example.demo.viewModel.payrollDetailVM;

import java.math.BigDecimal;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PayrollDetailFilterVM extends BaseFilterVM {
    private Long payrollId;
    private Long employeeId;
    private BigDecimal minWorkDays;
    private BigDecimal maxWorkDays;
    private BigDecimal minOvertimeHours;
    private BigDecimal maxOvertimeHours;
    private BigDecimal minBaseSalary;
    private BigDecimal maxBaseSalary;
    private BigDecimal minAllowance;
    private BigDecimal maxAllowance;
    private BigDecimal minOvertimePay;
    private BigDecimal maxOvertimePay;
    private BigDecimal minRewardAmount;
    private BigDecimal maxRewardAmount;
    private BigDecimal minViolationDeduction;
    private BigDecimal maxViolationDeduction;
    private BigDecimal minInsuranceDeduction;
    private BigDecimal maxInsuranceDeduction;
    private BigDecimal minGrossSalary;
    private BigDecimal maxGrossSalary;
    private BigDecimal minNetSalary;
    private BigDecimal maxNetSalary;
    private String note;
}
