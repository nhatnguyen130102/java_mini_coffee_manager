package com.example.demo.viewModel.ingredientVM;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class IngredientUpdateVM {
    private String name;
    private String unit;
    private BigDecimal stockQuantity;
    private BigDecimal minStockLevel;
    private BigDecimal unitCost;
    private Long supplierId;
}
