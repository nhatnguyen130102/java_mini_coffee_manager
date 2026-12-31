package com.example.demo.repository;

import com.example.demo.entity.Category;

public interface CategoryRepository extends BaseRepository<Category> {
    boolean existsByNameIgnoreCase(String name);
    boolean existsByNameIgnoreCaseAndIdNot(String name, Long id);
}
