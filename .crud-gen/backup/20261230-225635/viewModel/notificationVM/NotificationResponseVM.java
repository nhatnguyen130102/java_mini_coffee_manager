package com.example.demo.viewModel.notificationVM;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NotificationResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private String title;
    private String content;
    private String type;
    private Long referenceId;
    private LocalDateTime publishedAt;
}
