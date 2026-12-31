package com.example.demo.viewModel.employeeRewardVM;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeRewardUpdateVM {
    private Long employeeId;
    private LocalDate rewardDate;
    private String rewardType;
    private BigDecimal rewardAmount;
    private String description;
    private String status;
}
