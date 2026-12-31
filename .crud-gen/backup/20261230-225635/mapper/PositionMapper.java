package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.Position;
import com.example.demo.viewModel.positionVM.PositionCreateVM;
import com.example.demo.viewModel.positionVM.PositionUpdateVM;
import com.example.demo.viewModel.positionVM.PositionResponseVM;

@Mapper(componentModel = "spring")
public interface PositionMapper {

    Position toEntity(PositionCreateVM vm);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(PositionUpdateVM vm, @MappingTarget Position entity);

    PositionResponseVM toResponse(Position entity);
}
