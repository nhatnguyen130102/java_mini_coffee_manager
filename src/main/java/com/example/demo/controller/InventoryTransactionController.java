package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.InventoryTransaction;
import com.example.demo.repository.InventoryTransactionRepository;
import com.example.demo.service.InventoryTransactionService;
import com.example.demo.viewModel.inventoryTransactionVM.InventoryTransactionFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/inventory-transactions")
@Tag(name = "InventoryTransaction")
public class InventoryTransactionController
        extends BaseController<InventoryTransaction, InventoryTransactionFilter, InventoryTransactionRepository, InventoryTransactionService> {

    public InventoryTransactionController(InventoryTransactionService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'INVENTORY_TRANSACTION', 'VIEW')")
    public ResponseEntity<ApiResponse<List<InventoryTransaction>>> getAllInventoryTransactions(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject InventoryTransactionFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'INVENTORY_TRANSACTION', 'VIEW')")
    public ResponseEntity<ApiResponse<InventoryTransaction>> getInventoryTransactionById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'INVENTORY_TRANSACTION', 'CREATE')")
    public ResponseEntity<ApiResponse<InventoryTransaction>> createInventoryTransaction(@Valid @RequestBody InventoryTransaction body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'INVENTORY_TRANSACTION', 'UPDATE')")
    public ResponseEntity<ApiResponse<InventoryTransaction>> updateInventoryTransaction(
            @PathVariable Long id,
            @Valid @RequestBody InventoryTransaction body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'INVENTORY_TRANSACTION', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteInventoryTransaction(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
