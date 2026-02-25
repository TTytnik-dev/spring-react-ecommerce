package com.myshop;

import com.myshop.model.Product;
import com.myshop.repository.ProductRepository;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

@DataJpaTest
class ProductRepositoryTest {

    @Autowired
    private ProductRepository productRepository;

    @Test
    void findTop3ByOrderByPurchaseCountDesc_ShouldReturnTop3Products() {
        Product p1 = new Product(); p1.setName("Product 1"); p1.setPurchaseCount(10); p1.setReviewCount(0); p1.setAverageRating(0.0);
        Product p2 = new Product(); p2.setName("Product 2"); p2.setPurchaseCount(50); p2.setReviewCount(0); p2.setAverageRating(0.0);
        Product p3 = new Product(); p3.setName("Product 3"); p3.setPurchaseCount(5);  p3.setReviewCount(0); p3.setAverageRating(0.0);
        Product p4 = new Product(); p4.setName("Product 4"); p4.setPurchaseCount(100); p4.setReviewCount(0); p4.setAverageRating(0.0);

        productRepository.save(p1);
        productRepository.save(p2);
        productRepository.save(p3);
        productRepository.save(p4);

        List<Product> topProducts = productRepository.findTop3ByOrderByPurchaseCountDesc();

        Assertions.assertEquals(3, topProducts.size());
        Assertions.assertEquals("Product 4", topProducts.get(0).getName());
        Assertions.assertEquals("Product 2", topProducts.get(1).getName());
        Assertions.assertEquals("Product 1", topProducts.get(2).getName());
    }
}