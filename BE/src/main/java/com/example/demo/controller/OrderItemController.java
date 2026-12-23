package com.example.demo.controller;

import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.entity.OrderItem;
import com.example.demo.repository.OrderItemRepository;
import com.example.demo.service.OrderItemService;
import com.example.demo.viewModel.orderItemVM.OrderItemFilter;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/api/order-items")
@Tag(name = "OrderItem")
public class OrderItemController
        extends BaseController<OrderItem, OrderItemFilter, OrderItemRepository, OrderItemService> {

    public OrderItemController(OrderItemService service) {
        super(service);
    }

    @GetMapping("/getAll")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ORDER_ITEM', 'VIEW')")
    public ResponseEntity<ApiResponse<List<OrderItem>>> getAllOrderItems(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @ParameterObject OrderItemFilter filter) {
        return doGetAll(page, pageSize, filter);
    }

    @GetMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ORDER_ITEM', 'VIEW')")
    public ResponseEntity<ApiResponse<OrderItem>> getOrderItemById(@PathVariable Long id) {
        return doGetById(id);
    }

    @PostMapping("/create")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ORDER_ITEM', 'CREATE')")
    public ResponseEntity<ApiResponse<OrderItem>> createOrderItem(@Valid @RequestBody OrderItem body) {
        return doCreate(body);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ORDER_ITEM', 'UPDATE')")
    public ResponseEntity<ApiResponse<OrderItem>> updateOrderItem(
            @PathVariable Long id,
            @Valid @RequestBody OrderItem body) {
        return doUpdate(id, body);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@permissionService.hasPermission(authentication.principal.id, 'ORDER_ITEM', 'DELETE')")
    public ResponseEntity<ApiResponse<Void>> deleteOrderItem(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean soft) {
        return doDelete(id, soft);
    }
}
