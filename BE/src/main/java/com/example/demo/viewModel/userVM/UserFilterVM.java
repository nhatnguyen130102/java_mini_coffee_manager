
package com.example.demo.viewModel.userVM;

import com.example.demo.viewModel.BaseFilterVM;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserFilterVM extends BaseFilterVM {

    private String username;

    private String email;

    private String phoneNumber;

    private String fullName;

    private String status;

    private Long roleId;
}
