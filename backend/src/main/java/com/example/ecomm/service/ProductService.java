package com.example.ecomm.service;

import com.example.ecomm.dto.ProductDTO;
import com.example.ecomm.repository.ProductRepository;
import com.example.ecomm.service.mapper.DtoMapper;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductService {
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<ProductDTO> getAllProducts() {
        return productRepository.findAll().stream()
                .map(DtoMapper::toProductDto)
                .collect(Collectors.toList());
    }

    public List<ProductDTO> getProductsByCategory(String categoryName) {
        return productRepository.findAll().stream()
                .filter(p -> p.getCategory() != null)
                .filter(p -> {
                    String catVal = String.valueOf(p.getCategory());
                    // Frontend'den gelen "1" veya "Tulle" gibi değerleri handle eder
                    if (catVal.equals("1") || categoryName.equals("1")) return catVal.equals(categoryName);

                    // İsim bazlı eşleştirme (Fallback)
                    String translatedName = switch (catVal) {
                        case "1" -> "Tulle";
                        case "2" -> "Roller";
                        case "3" -> "Blackout";
                        case "4" -> "Zebra";
                        case "5" -> "Drapery";
                        case "6" -> "Vertical";
                        case "7" -> "Plisse";
                        default -> catVal;
                    };
                    return translatedName.equalsIgnoreCase(categoryName);
                })
                .map(DtoMapper::toProductDto)
                .collect(Collectors.toList());
    }

    public List<ProductDTO> getTopFeatured() {
        return productRepository.findAll().stream()
                .filter(p -> p.getPrice() > 0) // Örnek filtre: fiyatı olanlar
                .limit(8)
                .map(DtoMapper::toProductDto)
                .collect(Collectors.toList());
    }

    public ProductDTO getProductById(Long id) {
        return productRepository.findById(id)
                .map(DtoMapper::toProductDto)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    }
}