package com.example.ecomm.repository;

import com.example.ecomm.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // --- İŞTE EKSİK OLAN VE HATAYI VERDİREN METOT ---
    List<Product> findByCategory(String category);
    // ------------------------------------------------
}