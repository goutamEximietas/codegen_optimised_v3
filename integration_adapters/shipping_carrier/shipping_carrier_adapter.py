import requests

class ShippingCarrierAdapter:
    def __init__(self, base_url, api_key):
        self.base_url = base_url
        self.api_key = api_key
        self.headers = {"X-API-Key": self.api_key, "Content-Type": "application/json"}

    def create_shipment(self, shipment_data):
        url = f"{self.base_url}/shipments"
        response = requests.post(url, json=shipment_data, headers=self.headers)
        response.raise_for_status()
        return response.json()
