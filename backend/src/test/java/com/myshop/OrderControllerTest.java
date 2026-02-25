package com.myshop;

import com.myshop.dto.OrderRequestDto;
import com.myshop.repository.ProductRepository;
import com.myshop.service.OrderService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doThrow;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(com.myshop.controller.OrderController.class)
public class OrderControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private OrderService orderService;

    @MockitoBean
    private ProductRepository productRepository;

    @Test
    @WithMockUser
    void placeOrder_ShouldReturn200_WhenOrderIsValid() throws Exception {
        doNothing().when(orderService).createOrder(any(OrderRequestDto.class));

        String jsonPayload = """
                {
                    "email": "test@test.com",
                    "street": "Main St",
                    "items": []
                }
                """;

        mockMvc.perform(post("/api/orders/place")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(jsonPayload))
                .andExpect(status().isOk())
                .andExpect(content().string("Order placed successfully"));
    }

    @Test
    @WithMockUser
    void placeOrder_ShouldReturn500_WhenServiceThrowsException() throws Exception {
        doThrow(new RuntimeException("Database error")).when(orderService).createOrder(any(OrderRequestDto.class));

        String jsonPayload = "{\"email\": \"test@test.com\"}";

        mockMvc.perform(post("/api/orders/place")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(jsonPayload))
                .andExpect(status().isInternalServerError())
                .andExpect(content().string("Error processing order"));
    }
}