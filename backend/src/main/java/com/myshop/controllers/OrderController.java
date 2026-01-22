package com.myshop.controller;

import com.myshop.dto.OrderRequestDto;
import com.myshop.model.Order;
import com.myshop.model.Product;
import com.myshop.repository.ProductRepository;
import com.myshop.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private ProductRepository productRepository;

    @GetMapping("/user/{email}")
    public List<Order> getUserOrders(@PathVariable String email) {
        return orderService.getOrdersByUser(email);
    }

    @PostMapping("/place")
    public ResponseEntity<String> placeOrder(@RequestBody OrderRequestDto orderRequest) {
        try {
            orderService.createOrder(orderRequest);
            return ResponseEntity.ok("Order placed successfully");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error processing order");
        }
    }

    @GetMapping("/popular")
    public List<Product> getPopularProducts() {
        return productRepository.findTop3ByOrderByPurchaseCountDesc();
    }
}