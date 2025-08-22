import paho.mqtt.client as mqtt
import logging

class MQTTClient:
    def __init__(self, broker_url='localhost', broker_port=1883):
        self.client = mqtt.Client()
        self.broker_url = broker_url
        self.broker_port = broker_port

    def connect(self):
        self.client.on_connect = self.on_connect
        self.client.on_message = self.on_message
        self.client.connect(self.broker_url, self.broker_port, 60)
        self.client.loop_start()

    def on_connect(self, client, userdata, flags, rc):
        logging.info(f"Connected to MQTT broker with result code {rc}")
        # Subscribe to relevant topics
        client.subscribe("warehouse/tasks")

    def on_message(self, client, userdata, msg):
        logging.info(f"Received MQTT message on topic {msg.topic}: {msg.payload.decode()}")
        # TODO: Process message

    def publish(self, topic, payload):
        self.client.publish(topic, payload)

    def disconnect(self):
        self.client.loop_stop()
        self.client.disconnect()
