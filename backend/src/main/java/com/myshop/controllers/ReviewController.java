package com.myshop.controller;

import com.myshop.model.Product;
import com.myshop.model.Review;
import com.myshop.repository.ProductRepository;
import com.myshop.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private ProductRepository productRepository;

    @GetMapping("/{productId}")
    public List<Review> getProductReviews(@PathVariable Long productId) {
        return reviewRepository.findByProductId(productId);
    }

    @PostMapping("/add")
    public ResponseEntity<?> addReview(@RequestBody Map<String, Object> payload) {
        Long productId = Long.valueOf((Integer) payload.get("productId"));
        String email = (String) payload.get("email");
        String text = (String) payload.get("text");
        int rating = (Integer) payload.get("rating");

        Product product = productRepository.findById(productId).orElse(null);
        if (product == null) return ResponseEntity.badRequest().body("Product not found");

        Review review = new Review();
        review.setProduct(product);
        review.setUserEmail(email);
        review.setText(text != null ? text : "");
        review.setRating(rating);

        reviewRepository.saveAndFlush(review);

        updateProductRating(product);

        return ResponseEntity.ok("Review added");
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteReview(@PathVariable Long id) {
        Review review = reviewRepository.findById(id).orElse(null);
        if (review != null) {
            Product product = review.getProduct();
            reviewRepository.delete(review);
            reviewRepository.flush();
            updateProductRating(product);
            return ResponseEntity.ok("Deleted");
        }
        return ResponseEntity.notFound().build();
    }

    private void updateProductRating(Product product) {
        List<Review> allReviews = reviewRepository.findByProductId(product.getId());

        if (allReviews.isEmpty()) {
            product.setAverageRating(0.0);
            product.setReviewCount(0);
        } else {
            double sum = 0;
            for (Review r : allReviews) {
                sum += r.getRating();
            }
            double avg = sum / allReviews.size();
            product.setAverageRating(avg);
            product.setReviewCount(allReviews.size());
        }
        productRepository.save(product);
    }
}