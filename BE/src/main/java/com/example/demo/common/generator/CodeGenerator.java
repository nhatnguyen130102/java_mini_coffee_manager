package com.example.demo.common.generator;

import java.util.Objects;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

import com.example.demo.common.constants.CodeType;

import lombok.RequiredArgsConstructor;

@Component
public class CodeGenerator {

    private final JdbcTemplate jdbcTemplate;

    public CodeGenerator(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public String generate(CodeType type) {
        Objects.requireNonNull(type, "CodeType must not be null");

        String sequenceName = type.getSequenceName();
        Long nextValue = jdbcTemplate.queryForObject(
                "SELECT nextval(?)",
                Long.class,
                sequenceName);

        if (nextValue == null) {
            throw new IllegalStateException("Failed to generate sequence value for: " + sequenceName);
        }

        return String.format("%s-%010d", type.getPrefix(), nextValue);
    }
}