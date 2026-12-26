package com.example.demo.viewModel.userVM;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class UserCreateRequest {
    private String username;
    private String email;
    private String password;
    @Schema(nullable = true, example = "null")
    private String phoneNumber;
    private String fullName;
    @Schema(nullable = true, example = "null")
    private String address;
    private Boolean active = true;
    private Long roleId;
}
