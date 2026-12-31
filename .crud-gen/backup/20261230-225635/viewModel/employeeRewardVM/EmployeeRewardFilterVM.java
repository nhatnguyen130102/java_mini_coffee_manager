package com.example.demo.viewModel.employeeRewardVM;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeRewardFilterVM extends BaseFilterVM {
    private Long employeeId;
    private LocalDate rewardDateFrom;
    private LocalDate rewardDateTo;
    private String rewardType;
    private BigDecimal minRewardAmount;
    private BigDecimal maxRewardAmount;
    private String description;
    private String status;
}
