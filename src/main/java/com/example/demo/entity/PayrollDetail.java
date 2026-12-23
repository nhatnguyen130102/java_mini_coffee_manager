package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name = "payroll_details", uniqueConstraints = @UniqueConstraint(columnNames = { "payroll_id", "employee_id" }))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PayrollDetail extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "payroll_id", nullable = false)
    private Payroll payroll;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @Column(name = "work_days", precision = 6, scale = 2)
    private BigDecimal workDays = BigDecimal.ZERO;

    @Column(name = "overtime_hours", precision = 6, scale = 2)
    private BigDecimal overtimeHours = BigDecimal.ZERO;

    @Column(name = "base_salary", nullable = false, precision = 15, scale = 2)
    private BigDecimal baseSalary = BigDecimal.ZERO;

    @Column(name = "allowance", precision = 15, scale = 2)
    private BigDecimal allowance = BigDecimal.ZERO;

    @Column(name = "overtime_pay", precision = 15, scale = 2)
    private BigDecimal overtimePay = BigDecimal.ZERO;

    @Column(name = "reward_amount", precision = 15, scale = 2)
    private BigDecimal rewardAmount = BigDecimal.ZERO;

    @Column(name = "violation_deduction", precision = 15, scale = 2)
    private BigDecimal violationDeduction = BigDecimal.ZERO;

    @Column(name = "insurance_deduction", precision = 15, scale = 2)
    private BigDecimal insuranceDeduction = BigDecimal.ZERO;

    @Column(name = "gross_salary", nullable = false, precision = 15, scale = 2)
    private BigDecimal grossSalary = BigDecimal.ZERO;

    @Column(name = "net_salary", nullable = false, precision = 15, scale = 2)
    private BigDecimal netSalary = BigDecimal.ZERO;

    @Column(name = "note", length = 255)
    private String note;
}