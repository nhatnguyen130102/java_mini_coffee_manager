package com.example.demo.viewModel.roleVM;

import jakarta.validation.constraints.NotNull;

import java.util.Map;

public record UpdateRolePermissionsRequest(

        @NotNull Map<String, Map<String, Boolean>> permissions

) {
}