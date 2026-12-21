package com.example.ecomm.service.mapper;

import com.example.ecomm.dto.*;
import com.example.ecomm.model.*;
import java.util.stream.Collectors;

public class DtoMapper {

    // image_80ffa5.png'deki ProductService hatalarını çözen metodlar:
    public static ProductDTO toProductDto(Product product) {
        if (product == null) return null;
        return new ProductDTO(
                product.getId(), product.getName(), product.getDescription(),
                product.getPrice(), product.getStockQuantity(),
                product.getImageUrl(), product.getCategory(), product.getFeatured(), product.getDetails()
        );
    }

    public static Product toProductEntity(ProductDTO dto) {
        if (dto == null) return null;
        Product product = new Product();
        product.setId(dto.getId());
        product.setName(dto.getName());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setStockQuantity(dto.getStockQuantity());
        product.setImageUrl(dto.getImageUrl());
        product.setCategory(dto.getCategory());
        product.setFeatured(dto.getFeatured());
        product.setDetails(dto.getDetails());
        return product;
    }

    // Sipariş dönüşümleri
    public static OrderDTO toOrderDto(Order order) {
        if (order == null) return null;
        OrderDTO dto = new OrderDTO();
        dto.setId(order.getId());
        dto.setUserEmail(order.getUserEmail());
        dto.setPhone(order.getPhone());
        dto.setAddress(order.getAddress());
        dto.setTotalAmount(order.getTotalAmount());
        dto.setOrderStatus(order.getOrderStatus());
        dto.setPaymentStatus(order.getPaymentStatus());
        dto.setCreatedAt(order.getCreatedAt());
        dto.setCurrency(order.getCurrency());

        if (order.getItems() != null) {
            dto.setItems(order.getItems().stream()
                    .map(DtoMapper::toOrderItemDto)
                    .collect(Collectors.toList()));
        }
        return dto;
    }

    public static OrderItemDTO toOrderItemDto(OrderItem item) {
        if (item == null) return null;
        OrderItemDTO dto = new OrderItemDTO();
        dto.setId(item.getId());
        dto.setProductId(item.getProductId());
        dto.setName(item.getName());
        dto.setUnitPrice(item.getUnitPrice());
        dto.setQuantity(item.getQuantity());
        dto.setWidth(item.getWidth());
        dto.setHeight(item.getHeight());
        dto.setOptions(item.getOptions());
        return dto;
    }
}
