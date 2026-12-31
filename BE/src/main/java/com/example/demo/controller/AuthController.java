package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.common.constants.UserStatus;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Role;
import com.example.demo.mapper.UserMapper;
import com.example.demo.repository.RoleRepository;
import com.example.demo.service.AuthService;
import com.example.demo.service.UserService;
import com.example.demo.viewModel.authVM.AuthResponse;
import com.example.demo.viewModel.authVM.LoginRequest;
import com.example.demo.viewModel.authVM.RefreshTokenRequest;
import com.example.demo.viewModel.userVM.UserCreateRequest;
import com.example.demo.viewModel.userVM.UserCreateVM;
import com.example.demo.viewModel.userVM.UserResponseVM;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/admin/api/auth")
@Tag(name = "Authentication", description = "Các API xác thực")
public class AuthController {
    private final UserService userService;
    private final AuthService authService;
    private final UserMapper userMapper;
    private final RoleRepository roleRepository;

    public AuthController(UserService userService, AuthService authService, UserMapper userMapper,
            RoleRepository roleRepository) {
        this.userService = userService;
        this.authService = authService;
        this.userMapper = userMapper;
        this.roleRepository = roleRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @RequestBody LoginRequest request) {

        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refresh(
            @Valid @RequestBody RefreshTokenRequest request) {

        return ResponseEntity.ok(authService.refresh(request));
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<UserResponseVM>> createUser(
            @RequestBody UserCreateRequest user) {
        UserCreateVM vm = userMapper.toVM(user);

        Role role = roleRepository.findByName("employee")
                .orElseThrow(() -> new RuntimeException("Role not found"));

        vm.setStatus(UserStatus.NEW.name());
        vm.setRoleId(role.getId());

        UserResponseVM createdUser = userService.create(vm);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Cập nhật phân quyền thành công",
                        createdUser));
    }
}
