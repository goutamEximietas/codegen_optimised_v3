# Centralized Logging Pipeline

This directory contains configuration for Fluent Bit log collection and integration with the ELK stack.

## Configuration

- `fluent-bit-config.yaml`: ConfigMap for Fluent Bit with input from Kubernetes container logs and output to Elasticsearch.

## Compliance

- Logs are retained according to policy.
- Immutability is ensured by write-once storage in Elasticsearch.

## Usage

Deploy Fluent Bit with:

```bash
kubectl apply -f fluent-bit-config.yaml
```
