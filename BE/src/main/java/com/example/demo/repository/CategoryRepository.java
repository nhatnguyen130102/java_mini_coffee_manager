package com.example.demo.repository;

import com.example.demo.entity.Category;

public interface CategoryRepository extends BaseRepository<Category> {
    boolean existsByNameIgnoreCase(String name);
}
