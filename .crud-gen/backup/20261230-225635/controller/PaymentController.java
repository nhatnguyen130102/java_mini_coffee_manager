package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.Payment;
import com.example.demo.repository.PaymentRepository;
import com.example.demo.service.PaymentService;
import com.example.demo.viewModel.paymentVM.PaymentFilterVM;
import com.example.demo.viewModel.paymentVM.PaymentCreateVM;
import com.example.demo.viewModel.paymentVM.PaymentUpdateVM;
import com.example.demo.viewModel.paymentVM.PaymentResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/payments")
@Tag(name = "Payment")
public class PaymentController extends BaseController<
        Payment, PaymentFilterVM, PaymentRepository,
        PaymentCreateVM, PaymentUpdateVM, PaymentResponseVM, PaymentService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "paymentMethod",
            "amount",
            "paidAt",
            "transactionRef",
            "status",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public PaymentController(PaymentService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYMENT', 'VIEW')")
    public ResponseEntity<ApiResponse<List<PaymentResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject PaymentFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYMENT', 'VIEW')")
    public ResponseEntity<ApiResponse<PaymentResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYMENT', 'CREATE')")
    public ResponseEntity<ApiResponse<PaymentResponseVM>> create(
            @Valid @RequestBody PaymentCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYMENT', 'UPDATE')")
    public ResponseEntity<ApiResponse<PaymentResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody PaymentUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'PAYMENT', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
