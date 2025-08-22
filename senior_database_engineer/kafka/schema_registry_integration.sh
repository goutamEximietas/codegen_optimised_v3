#!/bin/bash
# Script to register Avro schemas with Kafka Schema Registry

SCHEMA_REGISTRY_URL=http://localhost:8081
TOPIC_NAME=$1
SCHEMA_FILE=$2

if [ -z "$TOPIC_NAME" ] || [ -z "$SCHEMA_FILE" ]; then
  echo "Usage: $0 <topic_name> <schema_file>"
  exit 1
fi

curl -X POST -H "Content-Type: application/vnd.schemaregistry.v1+json" \
     --data @${SCHEMA_FILE} \
     ${SCHEMA_REGISTRY_URL}/subjects/${TOPIC_NAME}-value/versions

# Usage example:
# ./schema_registry_integration.sh orders_topic senior_database_engineer/kafka/avro_schemas/orders.avsc
