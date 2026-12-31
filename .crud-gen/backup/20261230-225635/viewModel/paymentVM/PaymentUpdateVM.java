package com.example.demo.viewModel.paymentVM;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaymentUpdateVM {
    private Long orderId;
    private String paymentMethod;
    private BigDecimal amount;
    private LocalDateTime paidAt;
    private String transactionRef;
    private String status;
}
