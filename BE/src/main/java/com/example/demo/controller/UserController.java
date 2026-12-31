
package com.example.demo.controller;

import java.util.List;
import java.util.Set;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.UserService;
import com.example.demo.viewModel.userVM.UserCreateVM;
import com.example.demo.viewModel.userVM.UserFilterVM;
import com.example.demo.viewModel.userVM.UserResponseVM;
import com.example.demo.viewModel.userVM.UserUpdateVM;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/users")
@Tag(name = "User")
public class UserController extends
                BaseController<User, UserFilterVM, UserRepository, UserCreateVM, UserUpdateVM, UserResponseVM, UserService> {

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

        // =========================
        // GET ALL
        // =========================

        @GetMapping("/getAll")
        @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'USER', 'VIEW')")
        public ResponseEntity<ApiResponse<List<UserResponseVM>>> getAllUsers(
                        @RequestParam(defaultValue = "1") int page,
                        @RequestParam(defaultValue = "10") int pageSize,
                        @ParameterObject UserFilterVM filter) {

                return doGetAll(page, pageSize, filter);
        }

        // =========================
        // GET BY ID
        // =========================

        @GetMapping("/{id}")
        @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'USER', 'VIEW')")
        public ResponseEntity<ApiResponse<UserResponseVM>> getUserById(
                        @PathVariable Long id) {

                return doGetById(id);
        }

        // =========================
        // CREATE
        // =========================

        @PostMapping("/create")
        @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'USER', 'CREATE')")
        public ResponseEntity<ApiResponse<UserResponseVM>> createUser(
                        @Valid @RequestBody UserCreateVM request) {

                UserResponseVM created = service.create(request);

                return ResponseEntity
                                .status(HttpStatus.CREATED)
                                .body(
                                                ApiResponse.success(
                                                                "Tạo người dùng thành công",
                                                                created));
        }

        // =========================
        // UPDATE
        // =========================

        @PutMapping("/{id}")
        @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'USER', 'UPDATE')")
        public ResponseEntity<ApiResponse<UserResponseVM>> updateUser(
                        @PathVariable Long id,
                        @Valid @RequestBody UserUpdateVM body) {

                return doUpdate(id, body);
        }

        // =========================
        // DELETE
        // =========================

        @DeleteMapping("/{id}")
        @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'USER', 'DELETE')")
        public ResponseEntity<ApiResponse<Void>> deleteUser(
                        @PathVariable Long id,
                        @RequestParam(defaultValue = "true") boolean soft) {

                return doDelete(id, soft);
        }
}
