package com.example.demo.viewModel.employeeVM;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeCreateVM {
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
