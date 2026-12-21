package com.example.ecomm.service;

import com.example.ecomm.dto.ProductDTO;
import com.example.ecomm.model.Product;
import com.example.ecomm.repository.ProductRepository;
import com.example.ecomm.service.exception.NotFoundException;
import com.example.ecomm.service.mapper.DtoMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminProductService {
    private final ProductRepository productRepository;
    private final FileStorageService fileStorageService;

    public AdminProductService(ProductRepository productRepository, FileStorageService fileStorageService) {
        this.productRepository = productRepository;
        this.fileStorageService = fileStorageService;
    }

    public List<ProductDTO> listAll() {
        return productRepository.findAll().stream().map(DtoMapper::toProductDto).collect(Collectors.toList());
    }

    @Transactional
    public ProductDTO create(String name, String description, Double price, Boolean featured,
                             String details, String category, Integer stockQuantity, MultipartFile image) throws IOException {
        Product product = new Product();
        apply(product, name, description, price, featured, details, category, stockQuantity);
        String imageUrl = fileStorageService.saveProductImage(image);
        if (imageUrl != null) product.setImageUrl(imageUrl);
        return DtoMapper.toProductDto(productRepository.save(product));
    }

    @Transactional
    public ProductDTO update(Long id, String name, String description, Double price, Boolean featured,
                             String details, String category, Integer stockQuantity, MultipartFile image) throws IOException {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Product not found: " + id));
        apply(product, name, description, price, featured, details, category, stockQuantity);
        String imageUrl = fileStorageService.saveProductImage(image);
        if (imageUrl != null) product.setImageUrl(imageUrl);
        return DtoMapper.toProductDto(productRepository.save(product));
    }

    private void apply(Product product, String name, String description, Double price, Boolean featured,
                       String details, String category, Integer stockQuantity) {
        product.setName(name);
        product.setDescription(description);
        product.setPrice(price == null ? 0d : price);
        product.setFeatured(Boolean.TRUE.equals(featured));
        product.setDetails(details);
        if (stockQuantity != null) product.setStockQuantity(Math.max(0, stockQuantity));
        else if (product.getStockQuantity() == null) product.setStockQuantity(100);
        if (category != null && !category.isBlank()) product.setCategory(category);
        else if (product.getCategory() == null) product.setCategory("1");
    }

    @Transactional
    public void delete(Long id) {
        if (!productRepository.existsById(id)) throw new NotFoundException("Product not found: " + id);
        productRepository.deleteById(id);
    }
}
