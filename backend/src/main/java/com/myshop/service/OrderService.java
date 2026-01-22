package com.myshop.service;

import com.myshop.dto.OrderRequestDto;
import com.myshop.model.Order;
import com.myshop.model.OrderItem;
import com.myshop.model.Product;
import com.myshop.repository.OrderRepository;
import com.myshop.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class OrderService {

    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private OrderRepository orderRepository;
    @Autowired
    private JavaMailSender mailSender;

    public List<Order> getOrdersByUser(String email) {
        return orderRepository.findByUserEmailOrderByDateDesc(email);
    }

    @Transactional
    public void createOrder(OrderRequestDto request) {
        String fullAddress = String.format("%s %s, %s, %s, %s",
                request.getStreet(), request.getHouseNumber(), request.getCity(), request.getPsc(), request.getCountry());

        Order order = new Order();
        order.setUserEmail(request.getEmail());
        order.setPhone(request.getPhoneNumber());
        order.setAddress(fullAddress);

        double totalPrice = 0;
        StringBuilder emailText = new StringBuilder();
        emailText.append("Thank you for your order!\n\n")
                .append("Address: ").append(fullAddress).append("\n\nItems:\n");

        for (OrderRequestDto.OrderItemDto itemDto : request.getItems()) {
            OrderItem orderItem = new OrderItem();
            orderItem.setProductName(itemDto.getName());
            orderItem.setPrice(itemDto.getPrice());
            orderItem.setQuantity(itemDto.getQuantity());

            order.addItem(orderItem);

            Product product = productRepository.findById(itemDto.getId()).orElse(null);
            if (product != null) {
                product.setPurchaseCount(product.getPurchaseCount() + itemDto.getQuantity());
                productRepository.save(product);
            }

            double itemTotal = itemDto.getPrice() * itemDto.getQuantity();
            totalPrice += itemTotal;
            emailText.append("- ").append(itemDto.getName()).append(" x").append(itemDto.getQuantity()).append("\n");
        }

        order.setTotalPrice(totalPrice);

        orderRepository.save(order);

        sendConfirmationEmail(request.getEmail(), order.getId(), emailText.toString(), totalPrice);
    }

    private void sendConfirmationEmail(String to, Long orderId, String body, double total) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("noreply@myshop.com");
            message.setTo(to);
            message.setSubject("Order #" + orderId + " Confirmed");
            message.setText(body + "\nTotal: $" + total);
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Email failed: " + e.getMessage());
        }
    }
}