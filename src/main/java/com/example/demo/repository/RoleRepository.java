package com.example.demo.repository;

import java.util.Optional;

import com.example.demo.entity.Role;

public interface RoleRepository extends BaseRepository<Role> {
    boolean existsByNameIgnoreCase(String name);

    Optional<Role> findById(Long id);

    Optional<Role> findByName(String name);

}
