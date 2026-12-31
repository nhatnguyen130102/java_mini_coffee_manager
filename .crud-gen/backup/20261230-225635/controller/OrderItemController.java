package com.example.demo.controller;

import java.util.List;
import java.util.Set;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.OrderItem;
import com.example.demo.repository.OrderItemRepository;
import com.example.demo.service.OrderItemService;
import com.example.demo.viewModel.orderItemVM.OrderItemFilterVM;
import com.example.demo.viewModel.orderItemVM.OrderItemCreateVM;
import com.example.demo.viewModel.orderItemVM.OrderItemUpdateVM;
import com.example.demo.viewModel.orderItemVM.OrderItemResponseVM;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/order-items")
@Tag(name = "OrderItem")
public class OrderItemController extends BaseController<
        OrderItem, OrderItemFilterVM, OrderItemRepository,
        OrderItemCreateVM, OrderItemUpdateVM, OrderItemResponseVM, OrderItemService> {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "code",
            "quantity",
            "unitPrice",
            "discountAmount",
            "lineTotal",
            "note",
            "active",
            "createdAt",
            "createdBy",
            "updatedAt",
            "updatedBy");

    public OrderItemController(OrderItemService service) { super(service); }

    @Override
    protected Set<String> getAllowedSortFields() { return ALLOWED_SORT_FIELDS; }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ORDER_ITEM', 'VIEW')")
    public ResponseEntity<ApiResponse<List<OrderItemResponseVM>>> getAll(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject OrderItemFilterVM filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ORDER_ITEM', 'VIEW')")
    public ResponseEntity<ApiResponse<OrderItemResponseVM>> getById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ORDER_ITEM', 'CREATE')")
    public ResponseEntity<ApiResponse<OrderItemResponseVM>> create(
            @Valid @RequestBody OrderItemCreateVM body) { return doCreate(body); }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ORDER_ITEM', 'UPDATE')")
    public ResponseEntity<ApiResponse<OrderItemResponseVM>> update(
            @PathVariable Long id, @Valid @RequestBody OrderItemUpdateVM body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasModulePermission(authentication.principal.id, 'ORDER_ITEM', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id, @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
