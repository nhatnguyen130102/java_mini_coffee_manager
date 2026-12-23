package com.example.demo.service.iService;

import com.example.demo.entity.Category;
import com.example.demo.viewModel.categoryVM.CategoryFilter;

public interface ICategoryService extends IService<Category, CategoryFilter, Long> {
    boolean existsByName(String name);
}
