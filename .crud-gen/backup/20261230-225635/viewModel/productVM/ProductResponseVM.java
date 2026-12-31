package com.example.demo.viewModel.productVM;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private Long categoryId;
    private String name;
    private BigDecimal price;
    private BigDecimal costPrice;
    private String unit;
    private String imageUrl;
    private String description;
    private Boolean isAvailable;
}
