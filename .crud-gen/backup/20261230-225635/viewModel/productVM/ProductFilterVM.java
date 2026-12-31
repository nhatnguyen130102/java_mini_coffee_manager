package com.example.demo.viewModel.productVM;

import java.math.BigDecimal;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductFilterVM extends BaseFilterVM {
    private Long categoryId;
    private String name;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private BigDecimal minCostPrice;
    private BigDecimal maxCostPrice;
    private String unit;
    private String imageUrl;
    private String description;
    private Boolean isAvailable;
}
