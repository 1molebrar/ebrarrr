package com.example.ecomm.controller;

import com.example.ecomm.dto.OrderDTO;
import com.example.ecomm.model.OrderStatus;
import com.example.ecomm.model.PaymentStatus;
import com.example.ecomm.service.AdminOrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/orders")
public class AdminOrderController {
    private final AdminOrderService adminOrderService;

    public AdminOrderController(AdminOrderService adminOrderService) {
        this.adminOrderService = adminOrderService;
    }

    @GetMapping
    public List<OrderDTO> listOrders(
            @RequestParam(required = false) String userEmail,
            @RequestParam(required = false) String phone,
            @RequestParam(required = false) PaymentStatus paymentStatus,
            @RequestParam(required = false) OrderStatus orderStatus) {
        return adminOrderService.list(userEmail, phone, paymentStatus, orderStatus);
    }

    @PatchMapping("/{id}/status")
    public void updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        adminOrderService.updateStatus(id, body.get("orderStatus"));
    }
}
