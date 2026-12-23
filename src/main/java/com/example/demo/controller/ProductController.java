package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Product;
import com.example.demo.repository.ProductRepository;
import com.example.demo.service.ProductService;
import com.example.demo.viewModel.productVM.ProductFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/products")
@Tag(name = "Product")
public class ProductController
        extends BaseController<Product, ProductFilter, ProductRepository, ProductService> {

    public ProductController(ProductService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PRODUCT', 'VIEW')")
    public ResponseEntity<ApiResponse<List<Product>>> getAllProducts(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject ProductFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PRODUCT', 'VIEW')")
    public ResponseEntity<ApiResponse<Product>> getProductById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PRODUCT', 'CREATE')")
    public ResponseEntity<ApiResponse<Product>> createProduct(@Valid @RequestBody Product body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PRODUCT', 'UPDATE')")
    public ResponseEntity<ApiResponse<Product>> updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody Product body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PRODUCT', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteProduct(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
