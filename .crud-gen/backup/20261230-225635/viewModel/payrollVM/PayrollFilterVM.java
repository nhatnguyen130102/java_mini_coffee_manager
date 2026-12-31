package com.example.demo.viewModel.payrollVM;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PayrollFilterVM extends BaseFilterVM {
    private Integer minPayrollMonth;
    private Integer maxPayrollMonth;
    private Integer minPayrollYear;
    private Integer maxPayrollYear;
    private LocalDate periodStartFrom;
    private LocalDate periodStartTo;
    private LocalDate periodEndFrom;
    private LocalDate periodEndTo;
    private BigDecimal minTotalGross;
    private BigDecimal maxTotalGross;
    private BigDecimal minTotalDeduction;
    private BigDecimal maxTotalDeduction;
    private BigDecimal minTotalNet;
    private BigDecimal maxTotalNet;
    private String status;
    private LocalDateTime approvedAtFrom;
    private LocalDateTime approvedAtTo;
    private Long approvedById;
}
