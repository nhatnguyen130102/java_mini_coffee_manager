package com.example.demo.service.iService;

public interface IIngredientService {
    boolean existsByName(String name);
    boolean existsByNameAndIdNot(String name, Long id);
}
