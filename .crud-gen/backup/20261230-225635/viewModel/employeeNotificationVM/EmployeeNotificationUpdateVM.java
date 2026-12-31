package com.example.demo.viewModel.employeeNotificationVM;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeNotificationUpdateVM {
    private Long notificationId;
    private Long employeeId;
    private Boolean isRead;
    private LocalDateTime readAt;
}
