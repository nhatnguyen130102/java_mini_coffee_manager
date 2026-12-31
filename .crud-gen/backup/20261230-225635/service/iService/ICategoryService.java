package com.example.demo.service.iService;

public interface ICategoryService {
    boolean existsByName(String name);
    boolean existsByNameAndIdNot(String name, Long id);
}
