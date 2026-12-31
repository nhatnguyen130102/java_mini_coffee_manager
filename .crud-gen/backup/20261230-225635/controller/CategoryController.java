package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Category;
import com.example.demo.repository.CategoryRepository;
import com.example.demo.service.CategoryService;
import com.example.demo.viewModel.categoryVM.CategoryFilterVM;
import com.example.demo.viewModel.categoryVM.CategoryCreateVM;
import com.example.demo.viewModel.categoryVM.CategoryUpdateVM;
import com.example.demo.viewModel.categoryVM.CategoryResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/categories")
@Tag(name = "Category")
public class CategoryController extends BaseController<
        Category, CategoryFilterVM, CategoryRepository,
        CategoryCreateVM, CategoryUpdateVM, CategoryResponseVM, CategoryService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "name",
            "description",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public CategoryController(CategoryService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'CATEGORY', 'VIEW')")
    public ResponseEntity<ApiResponse<List<CategoryResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject CategoryFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'CATEGORY', 'VIEW')")
    public ResponseEntity<ApiResponse<CategoryResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'CATEGORY', 'CREATE')")
    public ResponseEntity<ApiResponse<CategoryResponseVM>> create(
            @Valid @RequestBody CategoryCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'CATEGORY', 'UPDATE')")
    public ResponseEntity<ApiResponse<CategoryResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody CategoryUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'CATEGORY', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
