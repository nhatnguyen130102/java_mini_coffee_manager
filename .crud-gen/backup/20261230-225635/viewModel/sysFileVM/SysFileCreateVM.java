package com.example.demo.viewModel.sysFileVM;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SysFileCreateVM {
    private String fileName;
    private String storedName;
    private String filePath;
    private String fileType;
    private String mimeType;
    private Long fileSize;
    private String extension;
    private String description;
}
