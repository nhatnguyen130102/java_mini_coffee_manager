package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Product;
import com.example.demo.repository.ProductRepository;
import com.example.demo.service.ProductService;
import com.example.demo.viewModel.productVM.ProductFilterVM;
import com.example.demo.viewModel.productVM.ProductCreateVM;
import com.example.demo.viewModel.productVM.ProductUpdateVM;
import com.example.demo.viewModel.productVM.ProductResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/products")
@Tag(name = "Product")
public class ProductController extends BaseController<
        Product, ProductFilterVM, ProductRepository,
        ProductCreateVM, ProductUpdateVM, ProductResponseVM, ProductService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "name",
            "price",
            "costPrice",
            "unit",
            "imageUrl",
            "description",
            "isAvailable",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public ProductController(ProductService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PRODUCT', 'VIEW')")
    public ResponseEntity<ApiResponse<List<ProductResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject ProductFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PRODUCT', 'VIEW')")
    public ResponseEntity<ApiResponse<ProductResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PRODUCT', 'CREATE')")
    public ResponseEntity<ApiResponse<ProductResponseVM>> create(
            @Valid @RequestBody ProductCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PRODUCT', 'UPDATE')")
    public ResponseEntity<ApiResponse<ProductResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody ProductUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PRODUCT', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
