package com.example.demo.service.iService;

public interface IWorkShiftService {
    boolean existsByName(String name);
    boolean existsByNameAndIdNot(String name, Long id);
}
