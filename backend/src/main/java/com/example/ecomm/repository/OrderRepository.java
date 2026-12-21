package com.example.ecomm.repository;

import com.example.ecomm.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    // Kullanıcının kendi siparişlerini görmesi için (Burası zaten vardı)
    List<Order> findByUserUidOrderByCreatedAtDesc(String userUid);

    // --- EKSİK OLAN VE HATAYI ÇÖZEN METOT BURASI ---
    // Admin'in tüm siparişleri en yeniden eskiye doğru görmesini sağlar.
    List<Order> findAllByOrderByCreatedAtDesc();
    // -----------------------------------------------
}
