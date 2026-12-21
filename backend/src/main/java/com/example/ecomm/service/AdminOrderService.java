package com.example.ecomm.service;

import com.example.ecomm.model.Order;
import com.example.ecomm.model.OrderStatus;
import com.example.ecomm.model.PaymentStatus;
import com.example.ecomm.repository.OrderRepository;
import com.example.ecomm.service.mapper.DtoMapper;
import com.example.ecomm.dto.OrderDTO;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminOrderService {

    private final OrderRepository orderRepository;

    public AdminOrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public List<OrderDTO> list(String email, String phone, PaymentStatus pStatus, OrderStatus oStatus) {
        return orderRepository.findAll().stream()
                .map(DtoMapper::toOrderDto)
                .collect(Collectors.toList());
    }

    public void updateStatus(Long id, String status) {
        Order order = orderRepository.findById(id).orElseThrow();
        order.setOrderStatus(OrderStatus.valueOf(status));
        orderRepository.save(order);
    }
}