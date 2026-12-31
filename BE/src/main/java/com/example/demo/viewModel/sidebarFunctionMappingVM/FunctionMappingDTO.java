package com.example.demo.viewModel.sidebarFunctionMappingVM;

import java.util.List;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FunctionMappingDTO {

    @NotBlank(message = "sidebarCode không được để trống")
    private String sidebarCode;

    @NotBlank(message = "action không được để trống")
    private String action;

    @NotNull(message = "functionIds không được null")
    private List<Long> functionIds;
}
