package com.example.demo.service.iService;

public interface IPositionService {
    boolean existsByName(String name);
    boolean existsByNameAndIdNot(String name, Long id);
}
