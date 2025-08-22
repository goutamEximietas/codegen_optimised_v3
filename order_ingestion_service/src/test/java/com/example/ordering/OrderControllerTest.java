package com.example.ordering;

import com.example.ordering.controller.OrderController;
import com.example.ordering.dto.OrderRequest;
import com.example.ordering.dto.OrderRequest.OrderItem;
import com.example.ordering.dto.OrderResponse;
import com.example.ordering.service.OrderService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.ResponseEntity;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

public class OrderControllerTest {

    @Mock
    private OrderService orderService;

    @InjectMocks
    private OrderController orderController;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testCreateOrder() {
        OrderResponse mockResponse = new OrderResponse("123", "CREATED");
        when(orderService.processOrder(any(OrderRequest.class))).thenReturn(mockResponse);

        OrderRequest orderRequest = new OrderRequest();
        orderRequest.setCustomerId("cust1");
        OrderItem item = new OrderItem();
        item.setProductId("prod1");
        item.setQuantity(2);
        orderRequest.setItems(List.of(item));

        ResponseEntity<OrderResponse> responseEntity = orderController.createOrder(orderRequest);

        assertEquals(201, responseEntity.getStatusCodeValue());
        assertEquals("123", responseEntity.getBody().getOrderId());
        assertEquals("CREATED", responseEntity.getBody().getStatus());
    }
}
