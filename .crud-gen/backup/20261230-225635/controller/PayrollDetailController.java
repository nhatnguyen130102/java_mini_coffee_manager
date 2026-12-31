package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.PayrollDetail;
import com.example.demo.repository.PayrollDetailRepository;
import com.example.demo.service.PayrollDetailService;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailFilterVM;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailCreateVM;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailUpdateVM;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/payroll-details")
@Tag(name = "PayrollDetail")
public class PayrollDetailController extends BaseController<
        PayrollDetail, PayrollDetailFilterVM, PayrollDetailRepository,
        PayrollDetailCreateVM, PayrollDetailUpdateVM, PayrollDetailResponseVM, PayrollDetailService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "workDays",
            "overtimeHours",
            "baseSalary",
            "allowance",
            "overtimePay",
            "rewardAmount",
            "violationDeduction",
            "insuranceDeduction",
            "grossSalary",
            "netSalary",
            "note",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public PayrollDetailController(PayrollDetailService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYROLL_DETAIL', 'VIEW')")
    public ResponseEntity<ApiResponse<List<PayrollDetailResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject PayrollDetailFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYROLL_DETAIL', 'VIEW')")
    public ResponseEntity<ApiResponse<PayrollDetailResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYROLL_DETAIL', 'CREATE')")
    public ResponseEntity<ApiResponse<PayrollDetailResponseVM>> create(
            @Valid @RequestBody PayrollDetailCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYROLL_DETAIL', 'UPDATE')")
    public ResponseEntity<ApiResponse<PayrollDetailResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody PayrollDetailUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYROLL_DETAIL', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
