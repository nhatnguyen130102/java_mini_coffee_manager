package com.example.demo.viewModel.userVM;

import java.time.LocalDateTime;
import java.util.Map;

import com.example.demo.security.CustomUserDetails;

import lombok.Data;

@Data
public class UserResponse {
    private Long id;
    private String username;
    private String email;
    private String phoneNumber;
    private String fullName;
    private String address;
    private Boolean active;
    private LocalDateTime createdAt;
    private String roleName;
    private String status;
    private Map<String, Map<String, Boolean>> permissions;

    public UserResponse() {
    }

    public UserResponse(CustomUserDetails detail) {
        this.id = detail.getUser().getId();
        this.username = detail.getUser().getUsername();
        this.email = detail.getUser().getEmail();
        this.phoneNumber = detail.getUser().getPhoneNumber();
        this.fullName = detail.getUser().getFullName();
        this.address = detail.getUser().getAddress();
        this.active = detail.getUser().getActive();
        this.createdAt = detail.getUser().getCreatedAt();
    }

    public UserResponse(
            Long id,
            String username,
            String email,
            String phoneNumber,
            String fullName,
            String address,
            Boolean active,
            LocalDateTime createdAt,
            String roleName, String status,
            Map<String, Map<String, Boolean>> permissions) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.fullName = fullName;
        this.address = address;
        this.active = active;
        this.createdAt = createdAt;
        this.roleName = roleName;
        this.status = status;
        this.permissions = permissions;
    }
}
