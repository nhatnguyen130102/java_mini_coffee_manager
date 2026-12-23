package com.example.demo.config;

import com.example.demo.common.constants.UserStatus;
import com.example.demo.entity.Role;
import com.example.demo.entity.User;
import com.example.demo.repository.RoleRepository;
import com.example.demo.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;
import java.util.Map;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

@Configuration
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {

        // =========================
        // 1. SEED ROLES
        // =========================

        Role adminRole = roleRepository.findByName("admin")
                .orElseGet(() -> {
                    Role role = new Role();
                    role.setCode("ROLE-0000000001");
                    role.setName("admin");
                    role.setDescription("Administrator");
                    role.setActive(true);
                    role.setCreatedBy("System");
                    role.setCreatedAt(LocalDateTime.now());
                    role.setPermissions(Map.of(
                            "*", Map.of("*", true)));
                    return roleRepository.save(role);
                });

        Role employeeRole = roleRepository.findByName("employee")
                .orElseGet(() -> {
                    Role role = new Role();
                    role.setCode("ROLE-0000000002");
                    role.setName("employee");
                    role.setDescription("Employee");
                    role.setActive(true);
                    role.setCreatedBy("System");
                    role.setCreatedAt(LocalDateTime.now());

                    return roleRepository.save(role);
                });

        roleRepository.findByName("manager")
                .orElseGet(() -> {
                    Role role = new Role();
                    role.setCode("ROLE-0000000003");
                    role.setName("manager");
                    role.setDescription("Manager");
                    role.setActive(true);
                    role.setCreatedBy("System");
                    role.setCreatedAt(LocalDateTime.now());

                    return roleRepository.save(role);
                });

        roleRepository.findByName("cashier")
                .orElseGet(() -> {
                    Role role = new Role();
                    role.setCode("ROLE-0000000004");
                    role.setName("cashier");
                    role.setDescription("Cashier");
                    role.setActive(true);
                    role.setCreatedBy("System");
                    role.setCreatedAt(LocalDateTime.now());

                    return roleRepository.save(role);
                });

        // =========================
        // 2. SEED USERS
        // =========================

        if (userRepository.findByUsername("admin").isEmpty()) {

            User admin = new User();
            admin.setStatus(UserStatus.APPROVED.name());
            admin.setCode("USER-0000000001");
            admin.setUsername("admin");
            admin.setEmail("admin@gmail.com");
            admin.setPassword(passwordEncoder.encode("123456"));
            admin.setFullName("Admin");
            admin.setActive(true);
            admin.setCreatedBy("System");
            admin.setCreatedAt(LocalDateTime.now());

            // Gán quyền admin
            admin.setRole(adminRole);

            userRepository.save(admin);
        }

        if (userRepository.findByUsername("user01").isEmpty()) {

            User user = new User();
            user.setStatus(UserStatus.APPROVED.name());
            user.setCode("USER-0000000002");
            user.setUsername("user01");
            user.setEmail("user01@gmail.com");
            user.setPassword(passwordEncoder.encode("123456"));
            user.setFullName("Nguyen Van A");
            user.setActive(true);
            user.setCreatedBy("System");
            user.setCreatedAt(LocalDateTime.now());

            // Gán quyền employee
            user.setRole(employeeRole);

            userRepository.save(user);
        }

        System.out.println("Seed data successfully!");
    }
}