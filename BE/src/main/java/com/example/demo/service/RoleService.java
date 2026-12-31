
package com.example.demo.service;

import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Role;
import com.example.demo.mapper.RoleMapper;
import com.example.demo.repository.RoleRepository;
import com.example.demo.viewModel.roleVM.RoleCreateVM;
import com.example.demo.viewModel.roleVM.RoleFilterVM;
import com.example.demo.viewModel.roleVM.RoleResponseVM;
import com.example.demo.viewModel.roleVM.RoleUpdateVM;
import com.example.demo.viewModel.roleVM.UpdateRolePermissionsRequest;

@Service
public class RoleService
        extends BaseService<Role, RoleFilterVM, RoleRepository, RoleCreateVM, RoleUpdateVM, RoleResponseVM> {

    private final RoleMapper roleMapper;

    public RoleService(
            RoleRepository repository,
            CodeGenerator codeGenerator,
            RoleMapper roleMapper) {

        super(repository, codeGenerator);
        this.roleMapper = roleMapper;
    }

    // =========================
    // BaseService overrides
    // =========================

    @Override
    protected CodeType getCodeType() {
        return CodeType.ROLE;
    }

    @Override
    protected Role toEntity(RoleCreateVM vm) {
        return roleMapper.toEntity(vm);
    }

    @Override
    protected void updateEntity(
            Role existing,
            RoleUpdateVM vm) {

        roleMapper.updateEntity(vm, existing);
    }

    @Override
    protected RoleResponseVM toResponse(Role entity) {
        return roleMapper.toResponse(entity);
    }

    // =========================
    // Filter
    // =========================

    @Override
    protected Specification<Role> buildCustomSpec(
            RoleFilterVM filter) {

        Specification<Role> spec = (root, query, cb) -> cb.conjunction();

        if (filter == null) {
            return spec;
        }

        if (filter.getName() != null
                && !filter.getName().isBlank()) {

            String like = "%" + filter.getName().trim().toLowerCase(Locale.ROOT) + "%";

            spec = spec.and((root, query, cb) -> cb.like(
                    cb.lower(root.get("name")),
                    like));
        }

        if (filter.getDescription() != null
                && !filter.getDescription().isBlank()) {

            String like = "%" + filter.getDescription().trim().toLowerCase(Locale.ROOT) + "%";

            spec = spec.and((root, query, cb) -> cb.like(
                    cb.lower(root.get("description")),
                    like));
        }

        return spec;
    }

    // =========================
    // Unique validation
    // =========================

    @Transactional(readOnly = true)
    public boolean existsByName(String name) {
        return name != null
                && repository.existsByNameIgnoreCase(name.trim());
    }

    @Override
    protected void beforeCreate(Role entity) {
        super.beforeCreate(entity);

        if (existsByName(entity.getName())) {
            throw new IllegalArgumentException(
                    "Role đã tồn tại với name: " + entity.getName());
        }
    }

    @Override
    protected void beforeUpdate(
            Role existing,
            RoleUpdateVM vm) {

        if (vm.getName() != null
                && !vm.getName().equalsIgnoreCase(existing.getName())
                && existsByName(vm.getName())) {

            throw new IllegalArgumentException(
                    "Role đã tồn tại với name: " + vm.getName());
        }
    }

    // =========================
    // Update permissions
    // =========================

    @Transactional
    public RoleResponseVM updatePermissions(
            Long roleId,
            UpdateRolePermissionsRequest request) {

        Role role = repository.findById(roleId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Role not found: " + roleId));

        Map<String, Map<String, Boolean>> permissions = normalizePermissions(request.permissions());

        role.setPermissions(permissions);

        Role savedRole = repository.save(role);

        return roleMapper.toResponse(savedRole);
    }

    private Map<String, Map<String, Boolean>> normalizePermissions(
            Map<String, Map<String, Boolean>> permissions) {

        Map<String, Map<String, Boolean>> result = new HashMap<>();

        if (permissions == null) {
            return result;
        }

        for (var entry : permissions.entrySet()) {

            if (entry.getKey() == null
                    || entry.getKey().isBlank()) {
                continue;
            }

            String functionCode = entry.getKey()
                    .trim()
                    .toUpperCase(Locale.ROOT);

            Map<String, Boolean> actions = entry.getValue();

            if (actions == null) {
                continue;
            }

            Map<String, Boolean> normalized = new HashMap<>();

            if (Boolean.TRUE.equals(actions.get("*"))) {

                normalized.put("*", true);

            } else {

                for (var actEntry : actions.entrySet()) {

                    if (actEntry.getKey() != null
                            && !actEntry.getKey().isBlank()) {

                        normalized.put(
                                actEntry.getKey()
                                        .trim()
                                        .toUpperCase(Locale.ROOT),
                                Boolean.TRUE.equals(actEntry.getValue()));
                    }
                }
            }

            result.put(functionCode, normalized);
        }

        return result;
    }
}
