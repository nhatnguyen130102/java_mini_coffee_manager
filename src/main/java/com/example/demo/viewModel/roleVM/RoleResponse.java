package com.example.demo.viewModel.roleVM;

import java.util.Map;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import lombok.*;

@Data
@AllArgsConstructor
public class RoleResponse {
    private Long id;
    private String name;
    private String description;
    private Boolean active;

    @JdbcTypeCode(SqlTypes.JSON)
    private Map<String, Map<String, Boolean>> permissions;
}
