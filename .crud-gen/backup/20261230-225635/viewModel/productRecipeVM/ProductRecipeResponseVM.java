package com.example.demo.viewModel.productRecipeVM;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductRecipeResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private Long productId;
    private Long ingredientId;
    private BigDecimal quantityRequired;
    private String unit;
}
