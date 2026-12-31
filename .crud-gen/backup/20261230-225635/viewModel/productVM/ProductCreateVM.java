package com.example.demo.viewModel.productVM;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductCreateVM {
    private Long categoryId;
    private String name;
    private BigDecimal price;
    private BigDecimal costPrice;
    private String unit;
    private String imageUrl;
    private String description;
    private Boolean isAvailable;
}
