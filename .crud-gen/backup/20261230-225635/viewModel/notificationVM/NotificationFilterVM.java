package com.example.demo.viewModel.notificationVM;

import java.time.LocalDateTime;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NotificationFilterVM extends BaseFilterVM {
    private String title;
    private String content;
    private String type;
    private Long referenceId;
    private LocalDateTime publishedAtFrom;
    private LocalDateTime publishedAtTo;
}
