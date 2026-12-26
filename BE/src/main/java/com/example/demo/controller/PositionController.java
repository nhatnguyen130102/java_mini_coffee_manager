package com.example.demo.controller;

import java.util.List;
import java.util.Set;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Position;
import com.example.demo.repository.PositionRepository;
import com.example.demo.service.PositionService;
import com.example.demo.viewModel.positionVM.PositionFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/positions")
@Tag(name = "Position")
public class PositionController
        extends BaseController<Position, PositionFilter, PositionRepository, PositionService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "name",
            "baseSalary",
            "description",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public PositionController(PositionService service) {
        super(service);
    }

    @Override
    protected Set<String> getAllowedSortFields() {
        return ALLOWED_SORT_FIELDS;
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'POSITION', 'VIEW')")
    public ResponseEntity<ApiResponse<List<Position>>> getAllPositions(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject PositionFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'POSITION', 'VIEW')")
    public ResponseEntity<ApiResponse<Position>> getPositionById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'POSITION', 'CREATE')")
    public ResponseEntity<ApiResponse<Position>> createPosition(@Valid @RequestBody Position body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'POSITION', 'UPDATE')")
    public ResponseEntity<ApiResponse<Position>> updatePosition(
            @PathVariable Long id,
            @Valid @RequestBody Position body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'POSITION', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deletePosition(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}