package com.myshop.controller;

import com.myshop.model.Order;
import com.myshop.model.OrderItem;
import com.myshop.model.Product;
import com.myshop.repository.OrderRepository;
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
    private OrderRepository orderRepository;

    @Autowired
    private JavaMailSender mailSender;

    @GetMapping("/user/{email}")
    public List<Order> getUserOrders(@PathVariable String email) {
        return orderRepository.findByUserEmailOrderByDateDesc(email);
    }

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

        Order order = new Order();
        order.setUserEmail(email);
        order.setPhone(phone);
        order.setAddress(fullAddress);

        double totalPrice = 0;
        StringBuilder emailText = new StringBuilder();

        emailText.append("Thank you for your order!\n\n")
                .append("Shipping Address:\n").append(fullAddress)
                .append("\n\nPhone: ").append(phone)
                .append("\n\nItems:\n");

        for (Map<String, Object> itemData : items) {
            Long productId = Long.valueOf((Integer) itemData.get("id"));
            int quantity = (Integer) itemData.get("quantity");
            String productName = (String) itemData.get("name");
            Double productPrice = ((Number) itemData.get("price")).doubleValue();

            OrderItem orderItem = new OrderItem();
            orderItem.setProductName(productName);
            orderItem.setPrice(productPrice);
            orderItem.setQuantity(quantity);
            order.addItem(orderItem);

            Product product = productRepository.findById(productId).orElse(null);
            if (product != null) {
                product.setPurchaseCount(product.getPurchaseCount() + quantity);
                productRepository.save(product);
            }

            double itemTotal = productPrice * quantity;
            totalPrice += itemTotal;

            emailText.append("- ").append(productName)
                    .append(" x").append(quantity)
                    .append(" = $").append(itemTotal).append("\n");
        }

        order.setTotalPrice(totalPrice);

        orderRepository.save(order);

        emailText.append("\nTotal: $").append(totalPrice);

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("noreply@myshop.com");
            message.setTo(email);
            message.setSubject("Order placed successfully! #" + order.getId());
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