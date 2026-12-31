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
import com.example.demo.viewModel.positionVM.PositionFilterVM;
import com.example.demo.viewModel.positionVM.PositionCreateVM;
import com.example.demo.viewModel.positionVM.PositionUpdateVM;
import com.example.demo.viewModel.positionVM.PositionResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/positions")
@Tag(name = "Position")
public class PositionController extends BaseController<
        Position, PositionFilterVM, PositionRepository,
        PositionCreateVM, PositionUpdateVM, PositionResponseVM, PositionService> {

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

    public PositionController(PositionService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'POSITION', 'VIEW')")
    public ResponseEntity<ApiResponse<List<PositionResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject PositionFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'POSITION', 'VIEW')")
    public ResponseEntity<ApiResponse<PositionResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'POSITION', 'CREATE')")
    public ResponseEntity<ApiResponse<PositionResponseVM>> create(
            @Valid @RequestBody PositionCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'POSITION', 'UPDATE')")
    public ResponseEntity<ApiResponse<PositionResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody PositionUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'POSITION', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
