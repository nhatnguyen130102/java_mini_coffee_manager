package com.example.demo.viewModel.employeeVM;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private Long userId;
    private Long positionId;
    private String fullName;
    private String phoneNumber;
    private LocalDate hireDate;
    private LocalDate terminationDate;
    private String salaryType;
    private BigDecimal baseSalary;
    private String status;
}
