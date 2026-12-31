package com.example.demo.mapper;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import com.example.demo.entity.AttendanceRecord;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordCreateVM;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordUpdateVM;
import com.example.demo.viewModel.attendanceRecordVM.AttendanceRecordResponseVM;

@Mapper(componentModel = "spring")
public interface AttendanceRecordMapper {

    @Mapping(target = "employee", ignore = true)
    @Mapping(target = "schedule", ignore = true)
    AttendanceRecord toEntity(AttendanceRecordCreateVM vm);

    @Mapping(target = "employee", ignore = true)
    @Mapping(target = "schedule", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(AttendanceRecordUpdateVM vm, @MappingTarget AttendanceRecord entity);

    @Mapping(target = "employeeId", source = "employee.id")
    @Mapping(target = "scheduleId", source = "schedule.id")
    AttendanceRecordResponseVM toResponse(AttendanceRecord entity);
}
