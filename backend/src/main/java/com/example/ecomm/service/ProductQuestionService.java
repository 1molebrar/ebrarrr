package com.example.ecomm.service;

import com.example.ecomm.model.Product;
import com.example.ecomm.model.ProductQuestion;
import com.example.ecomm.repository.ProductQuestionRepository;
import com.example.ecomm.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;
import java.util.List;

@Service
public class ProductQuestionService {
    private final ProductQuestionRepository questionRepository;
    private final ProductRepository productRepository;

    public ProductQuestionService(ProductQuestionRepository questionRepository, ProductRepository productRepository) {
        this.questionRepository = questionRepository;
        this.productRepository = productRepository;
    }

    public List<ProductQuestion> listForProduct(Long productId) {
        if (!productRepository.existsById(productId)) throw new IllegalArgumentException("Product not found.");
        return questionRepository.findByProductIdOrderByCreatedAtDesc(productId);
    }

    public List<ProductQuestion> listAll() {
        return questionRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public ProductQuestion ask(Long productId, String uid, String name, String email, String question) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new IllegalArgumentException("Product not found."));
        if (question == null || question.isBlank() || question.length() > 2000) {
            throw new IllegalArgumentException("Question must contain 1 to 2000 characters.");
        }
        ProductQuestion item = new ProductQuestion();
        item.setProductId(product.getId());
        item.setProductName(product.getName());
        item.setUserUid(uid);
        item.setUserName(name);
        item.setUserEmail(email);
        item.setQuestion(question.trim());
        return questionRepository.save(item);
    }

    @Transactional
    public ProductQuestion answer(Long id, String answer, String adminEmail) {
        if (answer == null || answer.isBlank() || answer.length() > 4000) {
            throw new IllegalArgumentException("Answer must contain 1 to 4000 characters.");
        }
        ProductQuestion item = questionRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Question not found."));
        item.setAnswer(answer.trim());
        item.setAnsweredBy(adminEmail);
        item.setAnsweredAt(Instant.now());
        return questionRepository.save(item);
    }
}
