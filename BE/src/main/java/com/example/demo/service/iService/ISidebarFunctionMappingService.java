package com.example.demo.service.iService;

import java.util.List;

import com.example.demo.viewModel.sidebarFunctionMappingVM.FunctionMappingDTO;

public interface ISidebarFunctionMappingService {

    List<FunctionMappingDTO> getAllGrouped();

    FunctionMappingDTO saveMappings(FunctionMappingDTO request);
}