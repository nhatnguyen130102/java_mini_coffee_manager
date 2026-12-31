package com.example.demo.viewModel.sysFunctionVM;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SysFunctionFilterVM extends BaseFilterVM {
    private String name;
    private String description;
    private String apiPath;
    private String httpMethod;
    private String module;
    private String permission;
    private Boolean publicApi;
    private String controllerName;
    private String methodName;
}
