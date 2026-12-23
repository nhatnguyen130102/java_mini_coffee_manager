package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.SalaryStructure;
import com.example.demo.repository.SalaryStructureRepository;
import com.example.demo.service.SalaryStructureService;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/salary-structures")
@Tag(name = "SalaryStructure")
public class SalaryStructureController
        extends BaseController<SalaryStructure, SalaryStructureFilter, SalaryStructureRepository, SalaryStructureService> {

    public SalaryStructureController(SalaryStructureService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SALARY_STRUCTURE', 'VIEW')")
    public ResponseEntity<ApiResponse<List<SalaryStructure>>> getAllSalaryStructures(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject SalaryStructureFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SALARY_STRUCTURE', 'VIEW')")
    public ResponseEntity<ApiResponse<SalaryStructure>> getSalaryStructureById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SALARY_STRUCTURE', 'CREATE')")
    public ResponseEntity<ApiResponse<SalaryStructure>> createSalaryStructure(@Valid @RequestBody SalaryStructure body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SALARY_STRUCTURE', 'UPDATE')")
    public ResponseEntity<ApiResponse<SalaryStructure>> updateSalaryStructure(
            @PathVariable Long id,
            @Valid @RequestBody SalaryStructure body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'SALARY_STRUCTURE', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteSalaryStructure(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
