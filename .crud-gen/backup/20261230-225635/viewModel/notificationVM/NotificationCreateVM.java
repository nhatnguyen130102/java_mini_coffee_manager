package com.example.demo.viewModel.notificationVM;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NotificationCreateVM {
    private String title;
    private String content;
    private String type;
    private Long referenceId;
    private LocalDateTime publishedAt;
}
