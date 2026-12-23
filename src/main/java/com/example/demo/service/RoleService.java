package com.example.demo.service;

import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.entity.Role;
import com.example.demo.mapper.RoleMapper;
import com.example.demo.repository.RoleRepository;
import com.example.demo.service.iService.IRoleService;
import com.example.demo.viewModel.roleVM.*;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RoleService implements IRoleService {
    private final RoleRepository roleRepository;
    private final RoleMapper roleMapper;

    public Role loadRoleByName(String name) {

        return roleRepository.findByName(name)
                .orElseThrow(() -> new RuntimeException(
                        "Role not found: " + name));
    }

    // Get All Users
    public Page<RoleResponse> getAllRoles(
            Pageable pageable,
            RoleFilter filter) {

        Specification<Role> spec = (root, query, cb) -> cb.conjunction();

        // Filter ID
        if (filter.getId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("id"), filter.getId()));
        }

        // Filter name
        if (filter.getName() != null && !filter.getName().isBlank()) {
            spec = spec.and((root, query, cb) -> cb.like(
                    cb.lower(root.get("name")),
                    "%" + filter.getName().trim().toLowerCase() + "%"));
        }

        // Filter code
        if (filter.getCode() != null && !filter.getCode().isBlank()) {
            spec = spec.and((root, query, cb) -> cb.like(
                    cb.lower(root.get("code")),
                    "%" + filter.getCode().trim().toLowerCase() + "%"));
        }

        // Filter active
        if (filter.getActive() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("active"), filter.getActive()));
        }

        // Filter createdAt
        if (filter.getCreatedAtFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("createdAt"),
                    filter.getCreatedAtFrom()));
        }

        if (filter.getCreatedAtTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("createdAt"),
                    filter.getCreatedAtTo()));
        }

        // Filter createdBy
        if (filter.getCreatedBy() != null && !filter.getCreatedBy().isBlank()) {
            spec = spec.and((root, query, cb) -> cb.like(
                    cb.lower(root.get("createdBy")),
                    "%" + filter.getCreatedBy().trim().toLowerCase() + "%"));
        }

        Page<Role> roles = roleRepository.findAll(spec, pageable);

        return roles.map(roleMapper::toResponse);
    }
}
