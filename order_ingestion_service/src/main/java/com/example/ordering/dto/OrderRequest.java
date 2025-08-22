package com.example.ordering.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class OrderRequest {

    @NotNull(message = "customerId is required")
    private String customerId;

    @NotEmpty(message = "items cannot be empty")
    private List<OrderItem> items;

    @Data
    public static class OrderItem {
        @NotNull(message = "productId is required")
        private String productId;

        @Min(value = 1, message = "quantity must be at least 1")
        private int quantity;
    }
}
