package com.example.demo.service.iService;

public interface IPermissionService {
    public boolean hasModulePermission(
            Long userId,
            String module,
            String action);
            
}
