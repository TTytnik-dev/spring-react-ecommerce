package com.myshop;

import com.myshop.model.Order;
import com.myshop.repository.OrderRepository;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

@DataJpaTest
class OrderRepositoryTest {

    @Autowired
    private OrderRepository orderRepository;

    @Test
    void calculateTotalSpentByUser_ShouldReturnSum() {
        Order o1 = new Order();
        o1.setUserEmail("user@fit.cvut.cz");
        o1.setTotalPrice(100.0);
        orderRepository.save(o1);

        Order o2 = new Order();
        o2.setUserEmail("user@fit.cvut.cz");
        o2.setTotalPrice(50.0);
        orderRepository.save(o2);

        Order o3 = new Order();
        o3.setUserEmail("other@fit.cvut.cz");
        o3.setTotalPrice(500.0);
        orderRepository.save(o3);

        Double total = orderRepository.calculateTotalSpentByUser("user@fit.cvut.cz");

        Assertions.assertEquals(150.0, total);
    }
}