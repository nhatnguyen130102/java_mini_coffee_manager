package com.example.demo.controller;

import java.util.List;
import java.util.Set;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import com.example.demo.common.pagination.PaginationUtils;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.BaseEntity;
import com.example.demo.repository.BaseRepository;
import com.example.demo.service.BaseService;
import com.example.demo.viewModel.BaseFilterVM;


public abstract class BaseController<T extends BaseEntity, F extends BaseFilterVM, R extends BaseRepository<T>, S extends BaseService<T, F, R>> {

    protected static final Set<String> DEFAULT_SORT_FIELDS = Set.of(
            "id",
            "code",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    protected final S service;

    protected BaseController(S service) {
        this.service = service;
    }

    protected Set<String> getAllowedSortFields() {
        return DEFAULT_SORT_FIELDS;
    }

    protected Pageable toPageable(int page, int pageSize) {
        return PaginationUtils.createPageable(page, pageSize);
    }

    protected Pageable toPageable(int page, int pageSize, F filter) {
        return PaginationUtils.createPageable(
                page,
                pageSize,
                filter != null ? filter.getSortBy() : null,
                filter != null ? filter.getSortDir() : null,
                getAllowedSortFields());
    }

    protected ResponseEntity<ApiResponse<List<T>>> doGetAll(int page, int pageSize, F filter) {
        Page<T> result = service.findAll(toPageable(page, pageSize, filter), filter);
        return ResponseEntity.ok(ApiResponse.page("Lấy danh sách thành công", result));
    }

    protected ResponseEntity<ApiResponse<List<T>>> doGetAllList(F filter) {
        List<T> result = service.findAllList(filter);
        return ResponseEntity.ok(ApiResponse.success("Lấy danh sách thành công", result));
    }

    protected ResponseEntity<ApiResponse<T>> doGetById(Long id) {
        return ResponseEntity.ok(ApiResponse.success("Lấy chi tiết thành công", service.findById(id)));
    }

    protected ResponseEntity<ApiResponse<T>> doCreate(T body) {
        T created = service.create(body);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Tạo mới thành công", created));
    }

    protected ResponseEntity<ApiResponse<T>> doUpdate(Long id, T body) {
        T updated = service.update(id, body);
        return ResponseEntity.ok(ApiResponse.success("Cập nhật thành công", updated));
    }

    protected ResponseEntity<ApiResponse<Void>> doDelete(Long id, boolean soft) {
        if (soft) {
            service.softDelete(id);
        } else {
            service.hardDelete(id);
        }
        return ResponseEntity.ok(ApiResponse.success("Xóa thành công", null));
    }

    /** Dùng cho controller có DTO/Response riêng (như UserController) */
    protected <RES> ResponseEntity<ApiResponse<List<RES>>> toPageResponse(String message, Page<RES> page) {
        return ResponseEntity.ok(ApiResponse.page(message, page));
    }
}