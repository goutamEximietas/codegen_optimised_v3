package com.example.ordering.service;

import com.example.ordering.dto.OrderRequest;
import com.example.ordering.dto.OrderResponse;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class OrderService {

    private final KafkaTemplate<String, String> kafkaTemplate;
    private static final String TOPIC = "orders";

    public OrderService(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public OrderResponse processOrder(OrderRequest orderRequest) {
        // Generate order ID
        String orderId = UUID.randomUUID().toString();

        // Serialize orderRequest to JSON (simple manual serialization for example)
        String orderEvent = String.format("{\"orderId\":\"%s\",\"customerId\":\"%s\"}", orderId, orderRequest.getCustomerId());

        // Publish to Kafka
        kafkaTemplate.send(TOPIC, orderId, orderEvent);

        // Return response
        return new OrderResponse(orderId, "CREATED");
    }
}
