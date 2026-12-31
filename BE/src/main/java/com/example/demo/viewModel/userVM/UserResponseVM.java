
package com.example.demo.viewModel.userVM;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Map;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserResponseVM {

    private Long id;

    private String code;

    private String username;

    private String email;

    private String phoneNumber;

    private String fullName;

    private String address;

    private LocalDate dateOfBirth;

    private String status;

    private Long roleId;

    private String roleName;

    private Boolean active;

    private LocalDateTime createdAt;

    private String createdBy;

    private LocalDateTime updatedAt;

    private String updatedBy;

    private Map<String, Map<String, Boolean>> permissions;
}
