package com.example.demo.viewModel.paymentVM;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaymentResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private Long orderId;
    private String paymentMethod;
    private BigDecimal amount;
    private LocalDateTime paidAt;
    private String transactionRef;
    private String status;
}
