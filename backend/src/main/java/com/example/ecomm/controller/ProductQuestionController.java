package com.example.ecomm.controller;

import com.example.ecomm.model.ProductQuestion;
import com.example.ecomm.security.FirebasePrincipal;
import com.example.ecomm.service.ProductQuestionService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api")
public class ProductQuestionController {
    private final ProductQuestionService service;

    public ProductQuestionController(ProductQuestionService service) { this.service = service; }

    @GetMapping("/products/{productId}/questions")
    public List<ProductQuestion> listForProduct(@PathVariable Long productId) {
        return service.listForProduct(productId);
    }

    @PostMapping("/products/{productId}/questions")
    public ResponseEntity<ProductQuestion> ask(@PathVariable Long productId,
            @Valid @RequestBody AskRequest request, Authentication authentication) {
        if (authentication == null || !(authentication.getPrincipal() instanceof FirebasePrincipal principal)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required");
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(service.ask(productId, principal.getUid(),
                principal.getName(), principal.getEmail(), request.question()));
    }

    @GetMapping("/admin/questions")
    public List<ProductQuestion> listAll() { return service.listAll(); }

    @PutMapping("/admin/questions/{id}/answer")
    public ProductQuestion answer(@PathVariable Long id, @Valid @RequestBody AnswerRequest request,
                                  Authentication authentication) {
        String email = authentication == null ? "Admin" : authentication.getName();
        return service.answer(id, request.answer(), email);
    }

    public record AskRequest(@NotBlank @Size(max = 2000) String question) {}
    public record AnswerRequest(@NotBlank @Size(max = 4000) String answer) {}
}
