package com.example.demo.common.pagination;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

public final class PaginationUtils {

    private PaginationUtils() {
    }

    public static Pageable createPageable(
            int page,
            int pageSize) {

        if (page < 1) {
            throw new IllegalArgumentException(
                    "Page phải lớn hơn hoặc bằng 1");
        }

        if (pageSize < 1 || pageSize > 100) {
            throw new IllegalArgumentException(
                    "PageSize phải nằm trong khoảng 1 đến 100");
        }

        return PageRequest.of(
                page - 1,
                pageSize,
                Sort.by(Sort.Direction.DESC, "id"));
    }
}