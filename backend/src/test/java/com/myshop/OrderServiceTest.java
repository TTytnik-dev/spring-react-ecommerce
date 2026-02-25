package com.myshop;

import com.myshop.dto.OrderRequestDto;
import com.myshop.model.Order;
import com.myshop.model.Product;
import com.myshop.repository.OrderRepository;
import com.myshop.repository.ProductRepository;
import com.myshop.service.OrderService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mail.javamail.JavaMailSender;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock
    private ProductRepository productRepository;
    @Mock
    private OrderRepository orderRepository;
    @Mock
    private JavaMailSender mailSender;

    @InjectMocks
    private OrderService orderService;

    @Test
    void createOrder_ShouldSaveOrder_WhenDataIsValid() {
        OrderRequestDto request = new OrderRequestDto();
        request.setEmail("test@test.com");
        request.setItems(new ArrayList<>());

        OrderRequestDto.OrderItemDto item = new OrderRequestDto.OrderItemDto();
        item.setId(1L);
        item.setQuantity(2);
        item.setPrice(100.0);
        item.setName("Test Product");
        request.getItems().add(item);

        Product productMock = new Product();
        productMock.setId(1L);
        productMock.setPurchaseCount(0);

        when(productRepository.findById(1L)).thenReturn(Optional.of(productMock));

        orderService.createOrder(request);

        verify(orderRepository, times(1)).save(any(Order.class));
        verify(productRepository, times(1)).save(any(Product.class));
    }

    @Test
    void createOrder_ShouldNotCrash_WhenProductNotFound() {
        OrderRequestDto request = new OrderRequestDto();
        request.setEmail("test@test.com");
        request.setItems(new ArrayList<>());

        OrderRequestDto.OrderItemDto item = new OrderRequestDto.OrderItemDto();
        item.setId(999L);
        item.setQuantity(1);
        item.setPrice(100.0);
        item.setName("Ghost Product");
        request.getItems().add(item);

        when(productRepository.findById(999L)).thenReturn(Optional.empty());

        orderService.createOrder(request);

        verify(orderRepository, times(1)).save(any(Order.class));

        verify(productRepository, never()).save(any(Product.class));
    }
}