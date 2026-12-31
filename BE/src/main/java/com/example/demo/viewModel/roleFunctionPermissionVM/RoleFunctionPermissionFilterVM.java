package com.example.demo.viewModel.roleFunctionPermissionVM;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RoleFunctionPermissionFilterVM extends BaseFilterVM {
    private Long roleId;
    private Long sysFunctionId;
}
