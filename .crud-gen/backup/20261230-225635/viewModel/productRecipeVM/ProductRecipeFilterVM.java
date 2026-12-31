package com.example.demo.viewModel.productRecipeVM;

import java.math.BigDecimal;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductRecipeFilterVM extends BaseFilterVM {
    private Long productId;
    private Long ingredientId;
    private BigDecimal minQuantityRequired;
    private BigDecimal maxQuantityRequired;
    private String unit;
}
