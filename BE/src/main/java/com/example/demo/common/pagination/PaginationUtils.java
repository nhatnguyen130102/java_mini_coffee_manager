package com.example.demo.common.pagination;

import java.util.Set;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

public final class PaginationUtils {

    private static final String DEFAULT_SORT_FIELD = "id";

    private PaginationUtils() {
    }

    public static Pageable createPageable(int page, int pageSize) {
        return createPageable(page, pageSize, DEFAULT_SORT_FIELD, "desc", Set.of(DEFAULT_SORT_FIELD));
    }

    public static Pageable createPageable(
            int page,
            int pageSize,
            String sortBy,
            String sortDir,
            Set<String> allowedSortFields) {

        if (page < 1) {
            throw new IllegalArgumentException(
                    "Page phải lớn hơn hoặc bằng 1");
        }

        if (pageSize < 1 || pageSize > 100) {
            throw new IllegalArgumentException(
                    "PageSize phải nằm trong khoảng 1 đến 100");
        }

        String field = (sortBy != null && !sortBy.isBlank())
                ? sortBy.trim()
                : DEFAULT_SORT_FIELD;

        if (allowedSortFields != null && !allowedSortFields.isEmpty()
                && !allowedSortFields.contains(field)) {
            field = DEFAULT_SORT_FIELD;
        }

        Sort.Direction direction = "asc".equalsIgnoreCase(sortDir != null ? sortDir.trim() : null)
                ? Sort.Direction.ASC
                : Sort.Direction.DESC;

        Sort sort = DEFAULT_SORT_FIELD.equals(field)
                ? Sort.by(direction, DEFAULT_SORT_FIELD)
                : Sort.by(direction, field).and(Sort.by(Sort.Direction.DESC, DEFAULT_SORT_FIELD));

        return PageRequest.of(page - 1, pageSize, sort);
    }
}
