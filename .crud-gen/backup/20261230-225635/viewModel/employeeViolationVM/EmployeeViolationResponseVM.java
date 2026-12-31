package com.example.demo.viewModel.employeeViolationVM;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeViolationResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private Long employeeId;
    private LocalDate violationDate;
    private String violationType;
    private BigDecimal penaltyAmount;
    private String description;
    private String status;
}
