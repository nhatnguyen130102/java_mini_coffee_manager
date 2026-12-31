package com.example.demo.repository;

import com.example.demo.entity.Position;

public interface PositionRepository extends BaseRepository<Position> {
    boolean existsByNameIgnoreCase(String name);
    boolean existsByNameIgnoreCaseAndIdNot(String name, Long id);
}
