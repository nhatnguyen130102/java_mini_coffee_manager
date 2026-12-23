package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Ingredient;
import com.example.demo.repository.IngredientRepository;
import com.example.demo.service.IngredientService;
import com.example.demo.viewModel.ingredientVM.IngredientFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/ingredients")
@Tag(name = "Ingredient")
public class IngredientController
        extends BaseController<Ingredient, IngredientFilter, IngredientRepository, IngredientService> {

    public IngredientController(IngredientService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'INGREDIENT', 'VIEW')")
    public ResponseEntity<ApiResponse<List<Ingredient>>> getAllIngredients(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject IngredientFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'INGREDIENT', 'VIEW')")
    public ResponseEntity<ApiResponse<Ingredient>> getIngredientById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'INGREDIENT', 'CREATE')")
    public ResponseEntity<ApiResponse<Ingredient>> createIngredient(@Valid @RequestBody Ingredient body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'INGREDIENT', 'UPDATE')")
    public ResponseEntity<ApiResponse<Ingredient>> updateIngredient(
            @PathVariable Long id,
            @Valid @RequestBody Ingredient body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'INGREDIENT', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteIngredient(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
