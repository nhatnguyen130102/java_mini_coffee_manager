package com.example.demo.viewModel.employeeVM;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeFilterVM extends BaseFilterVM {
    private Long userId;
    private Long positionId;
    private String fullName;
    private String phoneNumber;
    private LocalDate hireDateFrom;
    private LocalDate hireDateTo;
    private LocalDate terminationDateFrom;
    private LocalDate terminationDateTo;
    private String salaryType;
    private BigDecimal minBaseSalary;
    private BigDecimal maxBaseSalary;
    private String status;
}
