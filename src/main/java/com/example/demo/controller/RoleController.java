package com.example.demo.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.common.pagination.PaginationUtils;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.service.RoleService;
import com.example.demo.viewModel.roleVM.RoleFilter;
import com.example.demo.viewModel.roleVM.RoleResponse;
import lombok.RequiredArgsConstructor;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@RequestMapping("/admin/api/role")
@RequiredArgsConstructor
public class RoleController {
        public final RoleService roleService;

        @GetMapping("/getAll")
            @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ROLE', 'VIEW')")
        public ResponseEntity<ApiResponse<List<RoleResponse>>> getAllRoles(
                        @RequestParam(defaultValue = "1") int page,
                        @RequestParam(defaultValue = "10") int pageSize,
                        @ParameterObject RoleFilter filter) {
                Pageable pageable = PaginationUtils.createPageable(
                                page,
                                pageSize);

                Page<RoleResponse> users = roleService.getAllRoles(
                                pageable, filter);

                return ResponseEntity.ok(
                                ApiResponse.page(
                                                "Lấy danh sách người dùng thành công",
                                                users));
        }
}