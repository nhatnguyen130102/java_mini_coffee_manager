package com.example.demo.viewModel.authVM;

import com.example.demo.viewModel.userVM.UserResponse;
import com.example.demo.viewModel.userVM.UserResponseVM;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {

    private String accessToken;

    private String refreshToken;

    private String tokenType;

    private Long expiresIn;

    private UserResponseVM user;
}