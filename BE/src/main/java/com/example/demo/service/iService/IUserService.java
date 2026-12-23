package com.example.demo.service.iService;

import org.springframework.data.domain.*;
import org.springframework.security.core.userdetails.UserDetails;

import com.example.demo.viewModel.userVM.*;

public interface IUserService {
    Page<UserResponse> getAllUsers(Pageable pageable, UserFilter filter);

    UserResponse createUser(UserCreateRequest request);

    UserDetails loadUserById(Long id);
}
