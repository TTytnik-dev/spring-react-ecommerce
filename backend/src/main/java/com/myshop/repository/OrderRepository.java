package com.myshop.repository;

import com.myshop.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserEmailOrderByDateDesc(String userEmail);
    @Query("SELECT SUM(o.totalPrice) FROM Order o WHERE o.userEmail = :email")
    Double calculateTotalSpentByUser(@Param("email") String email);
}