package com.example.demo.service.iService;

import com.example.demo.entity.Ingredient;
import com.example.demo.viewModel.ingredientVM.IngredientFilter;

public interface IIngredientService extends IService<Ingredient, IngredientFilter, Long> {
    boolean existsByName(String name);
}
