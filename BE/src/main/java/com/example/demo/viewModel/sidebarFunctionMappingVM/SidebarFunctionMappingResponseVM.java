package com.example.demo.viewModel.sidebarFunctionMappingVM;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SidebarFunctionMappingResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private String sidebarCode;
    private String action;
    private Long sysFunctionId;
}
