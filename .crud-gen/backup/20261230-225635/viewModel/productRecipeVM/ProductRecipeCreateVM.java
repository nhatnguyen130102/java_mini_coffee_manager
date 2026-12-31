package com.example.demo.viewModel.productRecipeVM;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductRecipeCreateVM {
    private Long productId;
    private Long ingredientId;
    private BigDecimal quantityRequired;
    private String unit;
}
