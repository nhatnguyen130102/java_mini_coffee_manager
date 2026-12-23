package com.example.demo.viewModel.userVM;

import java.time.LocalDate;

import com.example.demo.viewModel.BaseFilterVM;

import lombok.*;

@Data
@NoArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class UserFilter extends BaseFilterVM {
    private String username;
    private String email;
    private String phoneNumber;
    private String fullName;
    private String address;
    private LocalDate dateOfBirth;
    private String status;
    private Long roleId;
}
