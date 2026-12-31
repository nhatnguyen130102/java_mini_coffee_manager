package com.example.demo.viewModel.inventoryTransactionVM;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InventoryTransactionFilterVM extends BaseFilterVM {
    private Long ingredientId;
    private Long supplierId;
    private Long performedById;
    private String transactionType;
    private BigDecimal minQuantity;
    private BigDecimal maxQuantity;
    private BigDecimal minUnitCost;
    private BigDecimal maxUnitCost;
    private BigDecimal minBalanceAfter;
    private BigDecimal maxBalanceAfter;
    private String referenceCode;
    private LocalDateTime transactionDateFrom;
    private LocalDateTime transactionDateTo;
    private String note;
}
