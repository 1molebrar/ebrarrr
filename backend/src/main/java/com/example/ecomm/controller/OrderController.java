package com.example.ecomm.controller;

import com.example.ecomm.dto.OrderDTO;
import com.example.ecomm.service.OrderService;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.List;
import com.example.ecomm.security.FirebasePrincipal;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*") // Frontend portun farklıysa erişim izni sağlar
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // @Valid ekleyerek gönderilen verilerin boş olmamasını kontrol ediyoruz
    @PostMapping("/confirm")
    public OrderDTO confirmOrder(@Valid @RequestBody OrderDTO orderDto, Authentication authentication) {
        FirebasePrincipal user = (FirebasePrincipal) authentication.getPrincipal();
        orderDto.setUserUid(user.getUid());
        orderDto.setUserEmail(user.getEmail());
        return orderService.saveOrder(orderDto);
    }

    @GetMapping({"/me", "/my-orders"})
    public List<OrderDTO> getMyOrders(Authentication authentication) {
        FirebasePrincipal user = (FirebasePrincipal) authentication.getPrincipal();
        return orderService.getOrdersForUser(user.getUid());
    }

}
