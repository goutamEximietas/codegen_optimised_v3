from zeep import Client

class ErpSoapAdapter:
    def __init__(self, wsdl_url):
        self.client = Client(wsdl_url)

    def get_order_status(self, order_id):
        response = self.client.service.GetOrderStatus(order_id)
        return response

    def update_inventory(self, product_id, quantity):
        response = self.client.service.UpdateInventory(product_id, quantity)
        return response
