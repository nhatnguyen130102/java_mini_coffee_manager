
package com.example.demo.viewModel.userVM;

import java.time.LocalDate;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserUpdateVM {

    @Email(message = "Email không hợp lệ")
    @Size(max = 100)
    private String email;

    @Size(max = 20)
    private String phoneNumber;

    @Size(max = 100)
    private String fullName;

    @Size(max = 255)
    private String address;

    private LocalDate dateOfBirth;

    private Long roleId;

    private String status;
}
