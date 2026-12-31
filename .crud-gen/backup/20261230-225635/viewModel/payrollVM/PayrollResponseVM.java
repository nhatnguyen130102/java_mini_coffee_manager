package com.example.demo.viewModel.payrollVM;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PayrollResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private Integer payrollMonth;
    private Integer payrollYear;
    private LocalDate periodStart;
    private LocalDate periodEnd;
    private BigDecimal totalGross;
    private BigDecimal totalDeduction;
    private BigDecimal totalNet;
    private String status;
    private LocalDateTime approvedAt;
    private Long approvedById;
}
