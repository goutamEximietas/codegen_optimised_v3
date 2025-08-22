# Kafka Cluster Deployment and Configuration Guide

## Overview
This document provides instructions for deploying and configuring the Kafka cluster for the task management application.

## Cluster Setup
- Deploy Kafka brokers with replication factor of 3 for high availability.
- Configure Zookeeper ensemble for cluster coordination.
- Ensure network security and firewall rules allow broker communication.

## Topic Configuration
- Topics:
  - orders_topic (6 partitions, 3 replicas, 7-day retention)
  - inventory_topic (4 partitions, 3 replicas, 3-day retention)
  - stock_adjustments_topic (3 partitions, 3 replicas, 3-day retention)
  - warehouse_tasks_topic (3 partitions, 3 replicas, 7-day retention)
- Use the provided `kafka_topics_config.yaml` for topic creation.

## Retention Policies
- Set retention.ms per topic as per business requirements.
- Monitor disk usage and adjust retention as needed.

## Schema Registry Integration
- Use Confluent Schema Registry for Avro schema management.
- Register schemas using the provided `schema_registry_integration.sh` script.
- Ensure compatibility settings are configured to avoid breaking changes.

## Security
- Enable SSL/TLS for broker and client communication.
- Configure SASL for authentication.
- Use ACLs to restrict topic access.

## Monitoring and Maintenance
- Use Kafka Manager or similar tools for cluster monitoring.
- Set up alerts for broker failures and disk usage.

## Testing
- Validate topic creation and configuration.
- Test message production and consumption.
- Verify schema registry integration.

---

For detailed configuration files and scripts, refer to the `senior_database_engineer/kafka/` directory.
