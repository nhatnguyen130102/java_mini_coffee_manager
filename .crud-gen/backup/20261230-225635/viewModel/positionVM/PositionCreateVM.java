package com.example.demo.viewModel.positionVM;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PositionCreateVM {
    private String name;
    private BigDecimal baseSalary;
    private String description;
}
