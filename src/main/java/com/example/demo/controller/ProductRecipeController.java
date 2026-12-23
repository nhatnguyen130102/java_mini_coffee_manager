package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.ProductRecipe;
import com.example.demo.repository.ProductRecipeRepository;
import com.example.demo.service.ProductRecipeService;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/product-recipes")
@Tag(name = "ProductRecipe")
public class ProductRecipeController
        extends BaseController<ProductRecipe, ProductRecipeFilter, ProductRecipeRepository, ProductRecipeService> {

    public ProductRecipeController(ProductRecipeService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PRODUCT_RECIPE', 'VIEW')")
    public ResponseEntity<ApiResponse<List<ProductRecipe>>> getAllProductRecipes(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject ProductRecipeFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PRODUCT_RECIPE', 'VIEW')")
    public ResponseEntity<ApiResponse<ProductRecipe>> getProductRecipeById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PRODUCT_RECIPE', 'CREATE')")
    public ResponseEntity<ApiResponse<ProductRecipe>> createProductRecipe(@Valid @RequestBody ProductRecipe body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PRODUCT_RECIPE', 'UPDATE')")
    public ResponseEntity<ApiResponse<ProductRecipe>> updateProductRecipe(
            @PathVariable Long id,
            @Valid @RequestBody ProductRecipe body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PRODUCT_RECIPE', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteProductRecipe(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
