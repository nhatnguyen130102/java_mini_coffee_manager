package com.example.demo.viewModel.positionVM;

import java.math.BigDecimal;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PositionFilterVM extends BaseFilterVM {
    private String name;
    private BigDecimal minBaseSalary;
    private BigDecimal maxBaseSalary;
    private String description;
}
