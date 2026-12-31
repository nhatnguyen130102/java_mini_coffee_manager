package com.example.demo.viewModel.employeeNotificationVM;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeNotificationResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private Long notificationId;
    private Long employeeId;
    private Boolean isRead;
    private LocalDateTime readAt;
}
