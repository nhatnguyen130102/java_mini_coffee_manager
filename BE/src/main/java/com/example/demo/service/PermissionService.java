package com.example.demo.service;

import java.util.Map;

import org.springframework.stereotype.Service;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.iService.IPermissionService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PermissionService implements IPermissionService {
    private final UserRepository userRepository;

    public boolean hasPermission(
            Long userId,
            String module,
            String action) {

        User user = userRepository.findById(userId)
                .orElse(null);

        if (user == null || user.getRole() == null) {
            return false;
        }

        Map<String, Map<String, Boolean>> permissions = user.getRole().getPermissions();

        if (permissions == null) {
            return false;
        }

        // Full permission toàn hệ thống
        if (Boolean.TRUE.equals(
                permissions.getOrDefault("*", Map.of()).get("*"))) {
            return true;
        }

        Map<String, Boolean> modulePermissions = permissions.get(module);

        if (modulePermissions == null) {
            return false;
        }

        // Kiểm tra quyền cụ thể
        return Boolean.TRUE.equals(modulePermissions.get(action));
    }
}
