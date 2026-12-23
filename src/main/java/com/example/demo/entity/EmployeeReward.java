package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "employee_rewards")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeReward extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @Column(name = "reward_date", nullable = false)
    private LocalDate rewardDate;

    @Column(name = "reward_type", nullable = false, length = 100)
    private String rewardType;

    @Column(name = "reward_amount", precision = 15, scale = 2)
    private BigDecimal rewardAmount = BigDecimal.ZERO;

    @Column(name = "description", length = 500)
    private String description;

    @Column(name = "status", nullable = false, length = 30)
    private String status = "PENDING"; // PENDING, APPLIED, CANCELLED
}