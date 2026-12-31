
package com.example.demo.service;

import java.time.LocalDate;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Role;
import com.example.demo.entity.User;
import com.example.demo.mapper.UserMapper;
import com.example.demo.repository.RoleRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.security.CustomUserDetails;
import com.example.demo.service.iService.IUserService;
import com.example.demo.viewModel.userVM.UserCreateRequest;
import com.example.demo.viewModel.userVM.UserCreateVM;
import com.example.demo.viewModel.userVM.UserFilterVM;
import com.example.demo.viewModel.userVM.UserResponse;
import com.example.demo.viewModel.userVM.UserResponseVM;
import com.example.demo.viewModel.userVM.UserUpdateVM;

@Service
public class UserService
        extends BaseService<User, UserFilterVM, UserRepository, UserCreateVM, UserUpdateVM, UserResponseVM>
        implements UserDetailsService, IUserService {

    private final RoleRepository roleRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository repository,
            CodeGenerator codeGenerator,
            UserMapper userMapper,
            PasswordEncoder passwordEncoder,
            RoleRepository roleRepository) {

        super(repository, codeGenerator);

        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
        this.roleRepository = roleRepository;
    }

    // =========================
    // BaseService overrides
    // =========================

    @Override
    protected CodeType getCodeType() {
        return CodeType.USER;
    }

    @Override
    protected User toEntity(UserCreateVM vm) {

        User user = userMapper.toEntity(vm);

        // Encode password trước khi lưu.
        user.setPassword(
                passwordEncoder.encode(vm.getPassword()));

        // Resolve Role từ roleId.
        Role role = roleRepository.findById(vm.getRoleId())
                .orElseThrow(() -> new RuntimeException("Role not found"));

        user.setRole(role);

        return user;
    }

    @Override
    protected void updateEntity(
            User existing,
            UserUpdateVM vm) {

        // Map các field thông thường.
        userMapper.updateEntity(vm, existing);

        // Chỉ đổi Role nếu client gửi roleId.
        if (vm.getRoleId() != null) {

            Role role = roleRepository.findById(vm.getRoleId())
                    .orElseThrow(() -> new RuntimeException("Role not found"));

            existing.setRole(role);
        }
    }

    @Override
    protected UserResponseVM toResponse(User entity) {
        return userMapper.toResponse(entity);
    }

    // =========================
    // Filter
    // =========================

    @Override
    protected Specification<User> buildCustomSpec(
            UserFilterVM filter) {

        Specification<User> spec = (root, query, cb) -> cb.conjunction();

        if (filter == null) {
            return spec;
        }

        if (filter.getPhoneNumber() != null
                && !filter.getPhoneNumber().isBlank()) {

            String like = "%" + filter.getPhoneNumber().trim() + "%";

            spec = spec.and((root, query, cb) -> cb.like(root.get("phoneNumber"), like));
        }

        if (filter.getFullName() != null
                && !filter.getFullName().isBlank()) {

            String like = "%" + filter.getFullName().trim().toLowerCase() + "%";

            spec = spec.and((root, query, cb) -> cb.like(
                    cb.lower(root.get("fullName")),
                    like));
        }

        if (filter.getUsername() != null
                && !filter.getUsername().isBlank()) {

            String like = "%" + filter.getUsername().trim().toLowerCase() + "%";

            spec = spec.and((root, query, cb) -> cb.like(
                    cb.lower(root.get("username")),
                    like));
        }

        if (filter.getEmail() != null
                && !filter.getEmail().isBlank()) {

            String like = "%" + filter.getEmail().trim().toLowerCase() + "%";

            spec = spec.and((root, query, cb) -> cb.like(
                    cb.lower(root.get("email")),
                    like));
        }

        if (filter.getStatus() != null
                && !filter.getStatus().isBlank()) {

            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("status"),
                    filter.getStatus().trim()));
        }

        if (filter.getRoleId() != null) {

            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("role").get("id"),
                    filter.getRoleId()));
        }

        return spec;
    }

    // =========================
    // Authentication
    // =========================

    @Override
    @Transactional
    public UserResponseVM createUser(UserCreateRequest request) {
        User user = userMapper.toEntity(request);
        Role role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() -> new RuntimeException("Role not found"));
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);
        // code và active tự gán trong BaseService.beforeCreate()

        UserCreateVM entry = userMapper.toUserCreateVM(user);

        UserResponseVM savedUser = create(entry);
        return savedUser;
    }

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(
            String usernameOrEmail) {

        User user = repository
                .findByUsernameOrEmail(
                        usernameOrEmail,
                        usernameOrEmail)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "User not found: " + usernameOrEmail));

        return new CustomUserDetails(user);
    }

    @Transactional(readOnly = true)
    public UserDetails loadUserById(Long id) {

        User user = repository.findById(id)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "User not found with id: " + id));

        return new CustomUserDetails(user);
    }
}
