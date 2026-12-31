package com.example.demo.service;

import java.util.Locale;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.iService.IPermissionService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PermissionService implements IPermissionService {
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public boolean hasModulePermission(
            Long userId,
            String module,
            String action) {

        if (userId == null || module == null || action == null) {
            return false;
        }

        User user = userRepository.findById(userId)
                .orElse(null);
        
        if (user == null || user.getRole() == null) {
            return false;
        }

        Map<String, Map<String, Boolean>> permissions = user.getRole().getPermissions();
        if (permissions == null || permissions.isEmpty()) {
            return false;
        }

        String targetAction = action.trim().toUpperCase(Locale.ROOT);

        // 1. Full quyền toàn hệ thống ("*")
        if (hasActionInMap(permissions.get("*"), targetAction)) {
            return true;
        }

        // 2. Lấy quyền theo module (hỗ trợ khớp chính xác + không phân biệt hoa thường + fallback số nhiều cũ)
        Map<String, Boolean> modulePermissions = findModulePermissions(permissions, module);
        if (modulePermissions == null) {
            return false;
        }

        // 3. Kiểm tra "*" trong module hoặc action cụ thể (không phân biệt hoa thường)
        return hasActionInMap(modulePermissions, targetAction);
    }

    private Map<String, Boolean> findModulePermissions(
            Map<String, Map<String, Boolean>> permissions,
            String module) {
        String normalized = module.trim().toUpperCase(Locale.ROOT);

        Map<String, Boolean> direct = permissions.get(module);
        if (direct != null) {
            return direct;
        }
        Map<String, Boolean> upper = permissions.get(normalized);
        if (upper != null) {
            return upper;
        }

        for (Map.Entry<String, Map<String, Boolean>> entry : permissions.entrySet()) {
            if (entry.getKey() == null || entry.getValue() == null) {
                continue;
            }
            String key = entry.getKey().trim().toUpperCase(Locale.ROOT);
            if (key.equals(normalized)
                    || key.equals(normalized + "S")
                    || (normalized.endsWith("Y")
                            && key.equals(normalized.substring(0, normalized.length() - 1) + "IES"))) {
                return entry.getValue();
            }
        }
        return null;
    }

    private boolean hasActionInMap(Map<String, Boolean> actionMap, String targetActionUpper) {
        if (actionMap == null || actionMap.isEmpty()) {
            return false;
        }
        if (Boolean.TRUE.equals(actionMap.get("*"))) {
            return true;
        }
        for (Map.Entry<String, Boolean> entry : actionMap.entrySet()) {
            if (entry.getKey() != null
                    && Boolean.TRUE.equals(entry.getValue())
                    && entry.getKey().trim().toUpperCase(Locale.ROOT).equals(targetActionUpper)) {
                return true;
            }
        }
        return false;
    }
}
