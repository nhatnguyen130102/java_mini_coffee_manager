package com.example.demo.viewModel.sidebarFunctionMappingVM;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SidebarFunctionMappingFilterVM extends BaseFilterVM {
    private String sidebarCode;
    private String action;
    private Long sysFunctionId;
}
