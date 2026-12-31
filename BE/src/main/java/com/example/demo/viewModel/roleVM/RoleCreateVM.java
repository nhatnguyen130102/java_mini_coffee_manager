
package com.example.demo.viewModel.roleVM;

import java.util.Map;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RoleCreateVM {

    @NotBlank(message = "Tên Role không được để trống")
    @Size(max = 100, message = "Tên Role tối đa 100 ký tự")
    private String name;

    @Size(max = 255)
    private String description;

    private Map<String, Map<String, Boolean>> permissions;
}
