package com.example.ecomm.controller;

import com.example.ecomm.dto.ProductDTO;
import com.example.ecomm.service.AdminProductService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/admin/products")
public class AdminProductController {
    private final AdminProductService adminProductService;

    public AdminProductController(AdminProductService adminProductService) {
        this.adminProductService = adminProductService;
    }

    @GetMapping
    public ResponseEntity<List<ProductDTO>> getAllProducts() {
        return ResponseEntity.ok(adminProductService.listAll());
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ProductDTO> createProduct(
            @RequestParam String name,
            @RequestParam(required = false) String description,
            @RequestParam Double price,
            @RequestParam(defaultValue = "false") Boolean featured,
            @RequestParam(required = false) String details,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Integer stockQuantity,
            @RequestPart(required = false) MultipartFile image) throws IOException {
        return ResponseEntity.ok(adminProductService.create(name, description, price, featured, details, category, stockQuantity, image));
    }

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ProductDTO> updateProduct(
            @PathVariable Long id,
            @RequestParam String name,
            @RequestParam(required = false) String description,
            @RequestParam Double price,
            @RequestParam(defaultValue = "false") Boolean featured,
            @RequestParam(required = false) String details,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Integer stockQuantity,
            @RequestPart(required = false) MultipartFile image) throws IOException {
        return ResponseEntity.ok(adminProductService.update(id, name, description, price, featured, details, category, stockQuantity, image));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        adminProductService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
