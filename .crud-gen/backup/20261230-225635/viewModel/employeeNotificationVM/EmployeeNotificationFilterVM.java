package com.example.demo.viewModel.employeeNotificationVM;

import java.time.LocalDateTime;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeNotificationFilterVM extends BaseFilterVM {
    private Long notificationId;
    private Long employeeId;
    private Boolean isRead;
    private LocalDateTime readAtFrom;
    private LocalDateTime readAtTo;
}
