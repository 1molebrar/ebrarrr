package com.example.ecomm.service;

import com.example.ecomm.dto.ReviewDTO;
import com.example.ecomm.model.Review;
import com.example.ecomm.repository.ReviewRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReviewService {
    private final ReviewRepository reviewRepository;

    public ReviewService(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    public List<Review> getReviewsByProductId(Long productId) {
        return reviewRepository.findByProductId(productId);
    }

    public List<ReviewDTO> listByProduct(Long productId) {
        return reviewRepository.findByProductId(productId).stream()
                .map(this::toReviewDto)
                .collect(Collectors.toList());
    }

    public ReviewDTO create(Long productId, String uid, String email, String name, int rating, String comment) {
        Review review = new Review();
        review.setProductId(productId);
        review.setUserUid(uid);
        review.setUserEmail(email);
        review.setUserName(name);
        review.setRating(rating);
        review.setComment(comment);
        
        Review saved = reviewRepository.save(review);
        return toReviewDto(saved);
    }

    private ReviewDTO toReviewDto(Review review) {
        if (review == null) return null;
        ReviewDTO dto = new ReviewDTO();
        dto.setId(review.getId());
        dto.setProductId(review.getProductId());
        dto.setUserId(review.getUserUid());
        dto.setUserName(review.getUserName());
        dto.setComment(review.getComment());
        dto.setRating(review.getRating() != null ? review.getRating() : 0);
        dto.setCreatedAt(review.getCreatedAt());
        return dto;
    }

    public RatingSummary ratingSummary(Long productId) {
        List<Review> reviews = reviewRepository.findByProductId(productId);
        if (reviews.isEmpty()) {
            return new RatingSummary(0.0, 0);
        }
        
        double average = reviews.stream()
                .filter(r -> r.getRating() != null)
                .mapToInt(Review::getRating)
                .average()
                .orElse(0.0);
        
        long count = reviews.size();
        return new RatingSummary(average, count);
    }

    public record RatingSummary(double average, long count) {}
}