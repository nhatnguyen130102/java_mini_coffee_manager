package com.example.demo.viewModel.orderItemVM;

import java.math.BigDecimal;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderItemFilterVM extends BaseFilterVM {
    private Long orderId;
    private Long productId;
    private Integer minQuantity;
    private Integer maxQuantity;
    private BigDecimal minUnitPrice;
    private BigDecimal maxUnitPrice;
    private BigDecimal minDiscountAmount;
    private BigDecimal maxDiscountAmount;
    private BigDecimal minLineTotal;
    private BigDecimal maxLineTotal;
    private String note;
}
