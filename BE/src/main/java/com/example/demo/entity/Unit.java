package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "units", uniqueConstraints = {
        @UniqueConstraint(name = "uk_units_name", columnNames = "name"),
        @UniqueConstraint(name = "uk_units_symbol", columnNames = "symbol")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Unit extends BaseEntity {

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @Column(name = "symbol", nullable = false, length = 20)
    private String symbol;

    @Column(name = "description", length = 255)
    private String description;
}