package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.PayrollDetail;
import com.example.demo.repository.PayrollDetailRepository;
import com.example.demo.service.PayrollDetailService;
import com.example.demo.viewModel.payrollDetailVM.PayrollDetailFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/payroll-details")
@Tag(name = "PayrollDetail")
public class PayrollDetailController
        extends BaseController<PayrollDetail, PayrollDetailFilter, PayrollDetailRepository, PayrollDetailService> {

    public PayrollDetailController(PayrollDetailService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PAYROLL_DETAIL', 'VIEW')")
    public ResponseEntity<ApiResponse<List<PayrollDetail>>> getAllPayrollDetails(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject PayrollDetailFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PAYROLL_DETAIL', 'VIEW')")
    public ResponseEntity<ApiResponse<PayrollDetail>> getPayrollDetailById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PAYROLL_DETAIL', 'CREATE')")
    public ResponseEntity<ApiResponse<PayrollDetail>> createPayrollDetail(@Valid @RequestBody PayrollDetail body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PAYROLL_DETAIL', 'UPDATE')")
    public ResponseEntity<ApiResponse<PayrollDetail>> updatePayrollDetail(
            @PathVariable Long id,
            @Valid @RequestBody PayrollDetail body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PAYROLL_DETAIL', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deletePayrollDetail(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
