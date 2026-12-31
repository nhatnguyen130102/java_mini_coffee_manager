package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.Notification;
import com.example.demo.viewModel.notificationVM.NotificationCreateVM;
import com.example.demo.viewModel.notificationVM.NotificationUpdateVM;
import com.example.demo.viewModel.notificationVM.NotificationResponseVM;

@Mapper(componentModel = "spring")
public interface NotificationMapper {

    Notification toEntity(NotificationCreateVM vm);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(NotificationUpdateVM vm, @MappingTarget Notification entity);

    NotificationResponseVM toResponse(Notification entity);
}
