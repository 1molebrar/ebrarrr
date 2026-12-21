package com.example.ecomm.service;

import com.example.ecomm.dto.OrderDTO;
import com.example.ecomm.dto.OrderItemDTO;
import com.example.ecomm.model.*;
import com.example.ecomm.repository.OrderRepository;
import com.example.ecomm.repository.ProductRepository;
import com.example.ecomm.service.exception.BadRequestException;
import com.example.ecomm.service.mapper.DtoMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final PricingService pricingService;

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository, PricingService pricingService) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.pricingService = pricingService;
    }

    @Transactional
    public OrderDTO saveOrder(OrderDTO dto) {
        if (dto.getItems() == null || dto.getItems().isEmpty()) {
            throw new BadRequestException("Order must contain at least one item");
        }

        Order order = new Order();
        order.setUserEmail(dto.getUserEmail());
        order.setUserUid(dto.getUserUid());
        order.setAddress(dto.getAddress());
        order.setPhone(dto.getPhone());
        order.setCurrency(dto.getCurrency() == null ? "TRY" : dto.getCurrency().toUpperCase());
        order.setOrderStatus(OrderStatus.NEW_ORDER);
        order.setPaymentStatus(PaymentStatus.SIMULATED);

        long total = 0;
        for (OrderItemDTO itemDto : dto.getItems()) {
            Product product = productRepository.findById(itemDto.getProductId())
                    .orElseThrow(() -> new BadRequestException("Product not found: " + itemDto.getProductId()));
            int quantity = Math.max(1, itemDto.getQuantity());
            Integer stock = product.getStockQuantity();
            if (stock != null && stock < quantity) {
                throw new BadRequestException("Not enough stock for " + product.getName() + ". Available: " + stock);
            }
            if (stock != null) product.setStockQuantity(stock - quantity);
            Double pleat = parsePleat(itemDto.getOptions());
            long unitPrice = pricingService.calculateUnitPriceCents(product, itemDto.getWidth(), itemDto.getHeight(), pleat);

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProductId(product.getId());
            item.setName(product.getName());
            item.setUnitPrice(unitPrice);
            item.setQuantity(quantity);
            item.setWidth(itemDto.getWidth());
            item.setHeight(itemDto.getHeight());
            item.setOptions(itemDto.getOptions());
            order.getItems().add(item);
            total += unitPrice * quantity;
        }
        order.setTotalAmount(total);
        return DtoMapper.toOrderDto(orderRepository.save(order));
    }

    private Double parsePleat(String options) {
        if (options == null || !options.startsWith("pleat=")) return 1d;
        try { return Double.parseDouble(options.substring("pleat=".length())); }
        catch (NumberFormatException ex) { return 1d; }
    }

    public List<OrderDTO> getOrdersForUser(String uid) {
        return orderRepository.findByUserUidOrderByCreatedAtDesc(uid).stream()
                .map(DtoMapper::toOrderDto).collect(Collectors.toList());
    }

}
