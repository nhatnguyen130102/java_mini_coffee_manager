package com.example.demo.viewModel.inventoryTransactionVM;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InventoryTransactionUpdateVM {
    private Long ingredientId;
    private Long supplierId;
    private Long performedById;
    private String transactionType;
    private BigDecimal quantity;
    private BigDecimal unitCost;
    private BigDecimal balanceAfter;
    private String referenceCode;
    private LocalDateTime transactionDate;
    private String note;
}
