package com.example.demo.viewModel.roleVM;

import java.util.Map;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RoleResponseVM {

    private Long id;

    private String code;

    private String name;

    private String description;

    private Map<String, Map<String, Boolean>> permissions;

    private Boolean active;

    private LocalDateTime createdAt;

    private String createdBy;

    private LocalDateTime updatedAt;

    private String updatedBy;
}