package com.example.demo.viewModel.sysFileVM;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SysFileResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private String fileName;
    private String storedName;
    private String filePath;
    private String fileType;
    private String mimeType;
    private Long fileSize;
    private String extension;
    private String description;
}
