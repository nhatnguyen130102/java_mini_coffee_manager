package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Payroll;
import com.example.demo.repository.PayrollRepository;
import com.example.demo.service.PayrollService;
import com.example.demo.viewModel.payrollVM.PayrollFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/payrolls")
@Tag(name = "Payroll")
public class PayrollController
        extends BaseController<Payroll, PayrollFilter, PayrollRepository, PayrollService> {

    public PayrollController(PayrollService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PAYROLL', 'VIEW')")
    public ResponseEntity<ApiResponse<List<Payroll>>> getAllPayrolls(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject PayrollFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PAYROLL', 'VIEW')")
    public ResponseEntity<ApiResponse<Payroll>> getPayrollById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PAYROLL', 'CREATE')")
    public ResponseEntity<ApiResponse<Payroll>> createPayroll(@Valid @RequestBody Payroll body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PAYROLL', 'UPDATE')")
    public ResponseEntity<ApiResponse<Payroll>> updatePayroll(
            @PathVariable Long id,
            @Valid @RequestBody Payroll body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'PAYROLL', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deletePayroll(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
