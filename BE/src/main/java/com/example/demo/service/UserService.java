package com.example.demo.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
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
import com.example.demo.viewModel.userVM.UserFilter;
import com.example.demo.viewModel.userVM.UserResponse;

@Service
public class UserService extends BaseService<User, UserFilter, UserRepository>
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

    @Override
    protected CodeType getCodeType() {
        return CodeType.USER;
    }

    @Override
    protected Specification<User> buildCustomSpec(UserFilter filter) {
        Specification<User> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getPhoneNumber() != null && !filter.getPhoneNumber().isBlank()) {
            String like = "%" + filter.getPhoneNumber().trim() + "%";
            spec = spec.and((root, query, cb) -> cb.like(root.get("phoneNumber"), like));
        }
        if (filter.getFullName() != null && !filter.getFullName().isBlank()) {
            String like = "%" + filter.getFullName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("fullName")), like));
        }
        if (filter.getUsername() != null && !filter.getUsername().isBlank()) {
            String like = "%" + filter.getUsername().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("username")), like));
        }
        if (filter.getEmail() != null && !filter.getEmail().isBlank()) {
            String like = "%" + filter.getEmail().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("email")), like));
        }
        if (filter.getStatus() != null && !filter.getStatus().isBlank()) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("status"), filter.getStatus().trim()));
        }
        if (filter.getRoleId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("role").get("id"), filter.getRoleId()));
        }

        return spec;
    }

    @Override
    public UserDetails loadUserByUsername(String usernameOrEmail) {
        User user = repository
                .findByUsernameOrEmail(usernameOrEmail, usernameOrEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + usernameOrEmail));
        return new CustomUserDetails(user);
    }

    public UserDetails loadUserById(Long id) {
        User user = repository.findById(id)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with id: " + id));
        return new CustomUserDetails(user);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<UserResponse> getAllUsers(Pageable pageable, UserFilter filter) {
        return findAll(pageable, filter).map(userMapper::toResponse);
    }

    @Override
    @Transactional
    public UserResponse createUser(UserCreateRequest request) {
        User user = userMapper.toEntity(request);
        Role role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() -> new RuntimeException("Role not found"));
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);
        // code và active tự gán trong BaseService.beforeCreate()
        User savedUser = create(user);
        return userMapper.toResponse(savedUser);
    }
}