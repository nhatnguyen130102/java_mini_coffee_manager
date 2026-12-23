package com.example.demo.repository;

import com.example.demo.entity.Ingredient;

public interface IngredientRepository extends BaseRepository<Ingredient> {
    boolean existsByNameIgnoreCase(String name);
}
