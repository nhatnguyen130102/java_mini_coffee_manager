package com.example.demo.viewModel.ingredientVM;

import java.math.BigDecimal;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class IngredientFilterVM extends BaseFilterVM {
    private String name;
    private String unit;
    private BigDecimal minStockQuantity;
    private BigDecimal maxStockQuantity;
    private BigDecimal minMinStockLevel;
    private BigDecimal maxMinStockLevel;
    private BigDecimal minUnitCost;
    private BigDecimal maxUnitCost;
    private Long supplierId;
}
