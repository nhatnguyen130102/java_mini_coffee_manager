package com.example.demo.viewModel.orderVM;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderFilterVM extends BaseFilterVM {
    private Long cashierId;
    private LocalDateTime orderTimeFrom;
    private LocalDateTime orderTimeTo;
    private String tableNumber;
    private String orderType;
    private BigDecimal minSubtotal;
    private BigDecimal maxSubtotal;
    private BigDecimal minDiscountAmount;
    private BigDecimal maxDiscountAmount;
    private BigDecimal minTaxAmount;
    private BigDecimal maxTaxAmount;
    private BigDecimal minTotalAmount;
    private BigDecimal maxTotalAmount;
    private String status;
    private String note;
}
