package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.SalaryStructure;
import com.example.demo.repository.SalaryStructureRepository;
import com.example.demo.service.SalaryStructureService;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureFilterVM;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureCreateVM;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureUpdateVM;
import com.example.demo.viewModel.salaryStructureVM.SalaryStructureResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/salary-structures")
@Tag(name = "SalaryStructure")
public class SalaryStructureController extends BaseController<
        SalaryStructure, SalaryStructureFilterVM, SalaryStructureRepository,
        SalaryStructureCreateVM, SalaryStructureUpdateVM, SalaryStructureResponseVM, SalaryStructureService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "baseSalary",
            "hourlyRate",
            "overtimeRate",
            "allowance",
            "insuranceDeduction",
            "effectiveFrom",
            "effectiveTo",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public SalaryStructureController(SalaryStructureService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SALARY_STRUCTURE', 'VIEW')")
    public ResponseEntity<ApiResponse<List<SalaryStructureResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject SalaryStructureFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SALARY_STRUCTURE', 'VIEW')")
    public ResponseEntity<ApiResponse<SalaryStructureResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SALARY_STRUCTURE', 'CREATE')")
    public ResponseEntity<ApiResponse<SalaryStructureResponseVM>> create(
            @Valid @RequestBody SalaryStructureCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SALARY_STRUCTURE', 'UPDATE')")
    public ResponseEntity<ApiResponse<SalaryStructureResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody SalaryStructureUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'SALARY_STRUCTURE', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
