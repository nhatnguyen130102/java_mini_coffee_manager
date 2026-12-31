package com.example.demo.viewModel.sysFunctionVM;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SysFunctionResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private String name;
    private String description;
    private String apiPath;
    private String httpMethod;
    private String module;
    private String permission;
    private Boolean publicApi;
    private String controllerName;
    private String methodName;
}
