package com.myshop.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderRequestDto {
    private String email;
    private String phoneNumber;
    private String street;
    private String houseNumber;
    private String city;
    private String psc;
    private String country;
    private List<OrderItemDto> items;

    @Data
    public static class OrderItemDto {
        private Long id;
        private String name;
        private Double price;
        private Integer quantity;
    }
}