package com.example.demo.repository;

import com.example.demo.entity.WorkShift;

public interface WorkShiftRepository extends BaseRepository<WorkShift> {
    boolean existsByNameIgnoreCase(String name);
}
