package com.example.demo.viewModel.paymentVM;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaymentFilterVM extends BaseFilterVM {
    private Long orderId;
    private String paymentMethod;
    private BigDecimal minAmount;
    private BigDecimal maxAmount;
    private LocalDateTime paidAtFrom;
    private LocalDateTime paidAtTo;
    private String transactionRef;
    private String status;
}
