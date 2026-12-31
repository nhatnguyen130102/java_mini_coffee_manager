package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.ProductRecipe;
import com.example.demo.repository.ProductRecipeRepository;
import com.example.demo.service.ProductRecipeService;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeFilterVM;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeCreateVM;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeUpdateVM;
import com.example.demo.viewModel.productRecipeVM.ProductRecipeResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/product-recipes")
@Tag(name = "ProductRecipe")
public class ProductRecipeController extends BaseController<
        ProductRecipe, ProductRecipeFilterVM, ProductRecipeRepository,
        ProductRecipeCreateVM, ProductRecipeUpdateVM, ProductRecipeResponseVM, ProductRecipeService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "quantityRequired",
            "unit",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public ProductRecipeController(ProductRecipeService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PRODUCT_RECIPE', 'VIEW')")
    public ResponseEntity<ApiResponse<List<ProductRecipeResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject ProductRecipeFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PRODUCT_RECIPE', 'VIEW')")
    public ResponseEntity<ApiResponse<ProductRecipeResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PRODUCT_RECIPE', 'CREATE')")
    public ResponseEntity<ApiResponse<ProductRecipeResponseVM>> create(
            @Valid @RequestBody ProductRecipeCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PRODUCT_RECIPE', 'UPDATE')")
    public ResponseEntity<ApiResponse<ProductRecipeResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody ProductRecipeUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PRODUCT_RECIPE', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
