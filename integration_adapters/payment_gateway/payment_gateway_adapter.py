import requests

class PaymentGatewayAdapter:
    def __init__(self, base_url, api_key):
        self.base_url = base_url
        self.api_key = api_key
        self.headers = {"Authorization": f"Bearer {self.api_key}", "Content-Type": "application/json"}

    def process_payment(self, payment_data):
        url = f"{self.base_url}/payments"
        response = requests.post(url, json=payment_data, headers=self.headers)
        response.raise_for_status()
        return response.json()
