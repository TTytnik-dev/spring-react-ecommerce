package com.myshop.controller;

import com.myshop.model.Product;
import com.myshop.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private JavaMailSender mailSender;

    @PostMapping("/place")
    public String placeOrder(@RequestBody Map<String, Object> orderData) {
        String email = (String) orderData.get("email");
        String phone = (String) orderData.get("phoneNumber");

        String street = (String) orderData.get("street");
        String houseNumber = (String) orderData.get("houseNumber");
        String city = (String) orderData.get("city");
        String psc = (String) orderData.get("psc");
        String country = (String) orderData.get("country");

        String fullAddress = String.format("%s %s, %s, %s, %s",
                street, houseNumber, city, psc, country);

        List<Map<String, Object>> items = (List<Map<String, Object>>) orderData.get("items");

        double totalPrice = 0;
        StringBuilder emailText = new StringBuilder();

        emailText.append("Thank you for your order!\n\n")
                .append("Shipping Address:\n").append(fullAddress)
                .append("\n\nPhone: ").append(phone)
                .append("\n\nItems:\n");

        for (Map<String, Object> item : items) {
            Long productId = Long.valueOf((Integer) item.get("id"));
            int quantity = (Integer) item.get("quantity");

            Product product = productRepository.findById(productId).orElse(null);
            if (product != null) {
                product.setPurchaseCount(product.getPurchaseCount() + quantity);
                productRepository.save(product);

                double itemTotal = product.getPrice() * quantity;
                totalPrice += itemTotal;

                emailText.append("- ").append(product.getName())
                        .append(" x").append(quantity)
                        .append(" = $").append(itemTotal).append("\n");
            }
        }

        emailText.append("\nTotal: $").append(totalPrice);

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("noreply@myshop.com");
            message.setTo(email);
            message.setSubject("Order placed successfully!");
            message.setText(emailText.toString());
            mailSender.send(message);
        } catch (Exception e) {
            e.printStackTrace();
            return "Order placed but email failed";
        }

        return "Order placed successfully";
    }

    @GetMapping("/popular")
    public List<Product> getPopularProducts() {
        return productRepository.findTop3ByOrderByPurchaseCountDesc();
    }
}