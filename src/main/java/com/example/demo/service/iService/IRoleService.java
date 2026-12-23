package com.example.demo.service.iService;

import com.example.demo.entity.Role;
import com.example.demo.viewModel.roleVM.RoleFilter;

public interface IRoleService extends IService<Role, RoleFilter, Long> {
    boolean existsByName(String name);
}
