package com.example.demo.common.response;

import org.springframework.data.domain.Page;

public record PaginationMeta(
        int page,
        int pageSize,
        long totalElements,
        int totalPages,
        boolean hasNext,
        boolean hasPrevious) {

    public static PaginationMeta from(Page<?> page) {

        return new PaginationMeta(
                page.getNumber() + 1,
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages(),
                page.hasNext(),
                page.hasPrevious());
    }
}