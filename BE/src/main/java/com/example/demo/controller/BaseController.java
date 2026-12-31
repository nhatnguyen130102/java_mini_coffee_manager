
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

public abstract class BaseController<T extends BaseEntity, F extends BaseFilterVM, R extends BaseRepository<T>, C, U, RES, S extends BaseService<T, F, R, C, U, RES>> {

    protected static final Set<String> DEFAULT_SORT_FIELDS = Set.of(
            "id", "code", "active",
            "createdAt", "createdBy",
            "updatedAt", "updatedBy");

    protected final S service;

    protected BaseController(S service) {
        this.service = service;
    }

    protected Set<String> getAllowedSortFields() {
        return DEFAULT_SORT_FIELDS;
    }

    protected Pageable toPageable(int page, int pageSize, F filter) {
        return PaginationUtils.createPageable(
                page,
                pageSize,
                filter != null ? filter.getSortBy() : null,
                filter != null ? filter.getSortDir() : null,
                getAllowedSortFields());
    }

    protected ResponseEntity<ApiResponse<List<RES>>> doGetAll(
            int page, int pageSize, F filter) {

        Page<RES> result = service.findAll(
                toPageable(page, pageSize, filter), filter);

        return ResponseEntity.ok(
                ApiResponse.page("Lấy danh sách thành công", result));
    }

    protected ResponseEntity<ApiResponse<List<RES>>> doGetAllList(F filter) {
        List<RES> result = service.findAllList(filter);

        return ResponseEntity.ok(
                ApiResponse.success("Lấy danh sách thành công", result));
    }

    protected ResponseEntity<ApiResponse<RES>> doGetById(Long id) {
        return ResponseEntity.ok(
                ApiResponse.success(
                        "Lấy chi tiết thành công",
                        service.findById(id)));
    }

    protected ResponseEntity<ApiResponse<RES>> doCreate(C body) {
        RES created = service.create(body);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Tạo mới thành công", created));
    }

    protected ResponseEntity<ApiResponse<RES>> doUpdate(Long id, U body) {
        RES updated = service.update(id, body);

        return ResponseEntity.ok(
                ApiResponse.success("Cập nhật thành công", updated));
    }

    protected ResponseEntity<ApiResponse<Void>> doDelete(
            Long id,
            boolean soft) {

        service.delete(id, soft);

        return ResponseEntity.ok(
                ApiResponse.success("Xoá thành công",null));
    }
}
