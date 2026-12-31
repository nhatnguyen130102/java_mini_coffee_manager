package com.example.demo.viewModel.sysFileVM;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SysFileFilterVM extends BaseFilterVM {
    private String fileName;
    private String storedName;
    private String filePath;
    private String fileType;
    private String mimeType;
    private Long minFileSize;
    private Long maxFileSize;
    private String extension;
    private String description;
}
