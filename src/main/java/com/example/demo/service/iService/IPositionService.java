package com.example.demo.service.iService;

import com.example.demo.entity.Position;
import com.example.demo.viewModel.positionVM.PositionFilter;

public interface IPositionService extends IService<Position, PositionFilter, Long> {
    boolean existsByName(String name);
}