package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.EmployeeNotification;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationCreateVM;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationUpdateVM;
import com.example.demo.viewModel.employeeNotificationVM.EmployeeNotificationResponseVM;

@Mapper(componentModel = "spring")
public interface EmployeeNotificationMapper {

    @Mapping(target = "notification", ignore = true)
    @Mapping(target = "employee", ignore = true)
    EmployeeNotification toEntity(EmployeeNotificationCreateVM vm);

    @Mapping(target = "notification", ignore = true)
    @Mapping(target = "employee", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(EmployeeNotificationUpdateVM vm, @MappingTarget EmployeeNotification entity);

    @Mapping(target = "notificationId", source = "notification.id")
    @Mapping(target = "employeeId", source = "employee.id")
    EmployeeNotificationResponseVM toResponse(EmployeeNotification entity);
}
