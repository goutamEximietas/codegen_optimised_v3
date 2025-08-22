"""
Locust load test script simulating order ingestion at peak TPS
"""
from locust import HttpUser, task, between

class OrderIngestionUser(HttpUser):
    wait_time = between(0.001, 0.005)  # simulate high TPS

    @task
    def submit_order(self):
        self.client.post("/api/orders", json={"order_id": "12345", "items": [{"id": "item1", "qty": 1}]})
