package com.example.demo.service.iService;

import org.springframework.data.domain.*;
import com.example.demo.viewModel.roleVM.*;

public interface IRoleService {
    Page<RoleResponse> getAllRoles(Pageable pageable, RoleFilter filter);
}
