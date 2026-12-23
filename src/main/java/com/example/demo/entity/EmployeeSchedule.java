package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "employee_schedules", uniqueConstraints = @UniqueConstraint(columnNames = { "employee_id", "work_date",
        "work_shift_id" }))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeSchedule extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "work_shift_id", nullable = false)
    private WorkShift workShift;

    @Column(name = "work_date", nullable = false)
    private LocalDate workDate;

    @Column(name = "status", nullable = false, length = 30)
    private String status = "SCHEDULED"; // SCHEDULED, COMPLETED, ABSENT, SWAPPED

    @Column(name = "note", length = 255)
    private String note;
}