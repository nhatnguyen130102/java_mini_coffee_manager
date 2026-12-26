package com.example.demo.repository;

import java.util.Optional;

import com.example.demo.entity.SysFunction;

public interface SysFunctionRepository extends BaseRepository<SysFunction> {
    Optional<SysFunction> findByApiPathAndHttpMethod(String apiPath, String httpMethod);
}
