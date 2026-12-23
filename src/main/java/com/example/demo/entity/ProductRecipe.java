package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name = "product_recipes", uniqueConstraints = @UniqueConstraint(columnNames = { "product_id", "ingredient_id" }))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProductRecipe extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "ingredient_id", nullable = false)
    private Ingredient ingredient;

    @Column(name = "quantity_required", nullable = false, precision = 15, scale = 3)
    private BigDecimal quantityRequired;

    @Column(name = "unit", length = 30)
    private String unit;
}