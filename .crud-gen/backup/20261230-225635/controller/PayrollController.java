package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Payroll;
import com.example.demo.repository.PayrollRepository;
import com.example.demo.service.PayrollService;
import com.example.demo.viewModel.payrollVM.PayrollFilterVM;
import com.example.demo.viewModel.payrollVM.PayrollCreateVM;
import com.example.demo.viewModel.payrollVM.PayrollUpdateVM;
import com.example.demo.viewModel.payrollVM.PayrollResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/payrolls")
@Tag(name = "Payroll")
public class PayrollController extends BaseController<
        Payroll, PayrollFilterVM, PayrollRepository,
        PayrollCreateVM, PayrollUpdateVM, PayrollResponseVM, PayrollService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "payrollMonth",
            "payrollYear",
            "periodStart",
            "periodEnd",
            "totalGross",
            "totalDeduction",
            "totalNet",
            "status",
            "approvedAt",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public PayrollController(PayrollService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYROLL', 'VIEW')")
    public ResponseEntity<ApiResponse<List<PayrollResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject PayrollFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYROLL', 'VIEW')")
    public ResponseEntity<ApiResponse<PayrollResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYROLL', 'CREATE')")
    public ResponseEntity<ApiResponse<PayrollResponseVM>> create(
            @Valid @RequestBody PayrollCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYROLL', 'UPDATE')")
    public ResponseEntity<ApiResponse<PayrollResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody PayrollUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYROLL', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
