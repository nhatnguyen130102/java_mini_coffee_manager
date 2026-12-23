package com.example.demo.common.response;

import java.util.List;

import org.springframework.data.domain.Page;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ApiResponse<T>(
                boolean success,
                String message,
                T data,
                PaginationMeta pagination) {

        // Response thành công
        public static <T> ApiResponse<T> success(
                        String message,
                        T data) {

                return new ApiResponse<>(
                                true,
                                message,
                                data,
                                null);
        }

        // Response thành công có phân trang
        public static <T> ApiResponse<List<T>> page(
                        String message,
                        Page<T> page) {

                return new ApiResponse<>(
                                true,
                                message,
                                page.getContent(),
                                PaginationMeta.from(page));
        }

        // Response thất bại
        public static ApiResponse<Void> error(
                        String message) {

                return new ApiResponse<>(
                                false,
                                message,
                                null,
                                null);
        }
}