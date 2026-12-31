package com.example.demo.viewModel.roleFunctionPermissionVM;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RoleFunctionPermissionResponseVM {
    private Long id;
    private String code;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime updatedAt;
    private String updatedBy;
    private Long roleId;
    private Long sysFunctionId;
}
