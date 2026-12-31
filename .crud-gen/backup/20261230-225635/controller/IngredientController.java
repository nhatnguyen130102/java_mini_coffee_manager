package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Ingredient;
import com.example.demo.repository.IngredientRepository;
import com.example.demo.service.IngredientService;
import com.example.demo.viewModel.ingredientVM.IngredientFilterVM;
import com.example.demo.viewModel.ingredientVM.IngredientCreateVM;
import com.example.demo.viewModel.ingredientVM.IngredientUpdateVM;
import com.example.demo.viewModel.ingredientVM.IngredientResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/ingredients")
@Tag(name = "Ingredient")
public class IngredientController extends BaseController<
        Ingredient, IngredientFilterVM, IngredientRepository,
        IngredientCreateVM, IngredientUpdateVM, IngredientResponseVM, IngredientService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "name",
            "unit",
            "stockQuantity",
            "minStockLevel",
            "unitCost",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public IngredientController(IngredientService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'INGREDIENT', 'VIEW')")
    public ResponseEntity<ApiResponse<List<IngredientResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject IngredientFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'INGREDIENT', 'VIEW')")
    public ResponseEntity<ApiResponse<IngredientResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'INGREDIENT', 'CREATE')")
    public ResponseEntity<ApiResponse<IngredientResponseVM>> create(
            @Valid @RequestBody IngredientCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'INGREDIENT', 'UPDATE')")
    public ResponseEntity<ApiResponse<IngredientResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody IngredientUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'INGREDIENT', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
