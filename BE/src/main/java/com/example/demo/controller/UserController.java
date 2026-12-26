package com.example.demo.controller;

import java.util.List;
import java.util.Set;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.UserService;
import com.example.demo.viewModel.userVM.UserCreateRequest;
import com.example.demo.viewModel.userVM.UserFilter;
import com.example.demo.viewModel.userVM.UserResponse;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/users")
@Tag(name = "User")
public class UserController extends BaseController<User, UserFilter, UserRepository, UserService> {

        private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
                        "id",
                        "code",
                        "username",
                        "email",
                        "phoneNumber",
                        "fullName",
                        "address",
                        "status",
                        "active",
                        "createdAt",
                        "createdBy",
                        "updatedAt",
                        "updatedBy");

        public UserController(UserService userService) {
                super(userService);
        }

        @Override
        protected Set<String> getAllowedSortFields() {
                return ALLOWED_SORT_FIELDS;
        }

        @GetMapping("/getAll")
        @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'USER', 'VIEW')")
        public ResponseEntity<ApiResponse<List<UserResponse>>> getAllUsers(
                        @RequestParam(defaultValue = "1") int page,
                        @RequestParam(defaultValue = "10") int pageSize,
                        @ParameterObject UserFilter filter) {
                Page<UserResponse> users = service.getAllUsers(toPageable(page, pageSize, filter), filter);
                return toPageResponse("Lấy danh sách người dùng thành công", users);
        }

        @GetMapping("/{id}")
        @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'USER', 'VIEW')")
        public ResponseEntity<ApiResponse<User>> getUserById(@PathVariable Long id) {
                return doGetById(id);
        }

        @PostMapping("/create")
        @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'USER', 'CREATE')")
        public ResponseEntity<ApiResponse<UserResponse>> createUser(
                        @Valid @RequestBody UserCreateRequest request) {
                UserResponse created = service.createUser(request);
                return ResponseEntity.status(HttpStatus.CREATED)
                                .body(ApiResponse.success("Tạo người dùng thành công", created));
        }

        @DeleteMapping("/{id}")
        @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'USER', 'DELETE')")
        public ResponseEntity<ApiResponse<Void>> deleteUser(
                        @PathVariable Long id,
                        @RequestParam(defaultValue = "true") boolean soft) {
                return doDelete(id, soft);
        }

        @PutMapping("/{id}")
        @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'USER', 'UPDATE')")
        public ResponseEntity<ApiResponse<User>> UpdateUser(
                        @PathVariable Long id,
                        @Valid @RequestBody User body) {
                return doUpdate(id, body);
        }
}