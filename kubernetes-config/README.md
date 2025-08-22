# Kubernetes Cluster Configuration

This directory contains configuration files and manifests for the Kubernetes cluster on AWS EKS.

## Cluster Setup

- `cluster-setup.yaml`: EKS cluster configuration using eksctl.
- `autoscaling.yaml`: Cluster autoscaler configuration.
- `hpa.yaml`: Horizontal Pod Autoscaler for task-service.
- `namespaces.yaml`: Namespace manifests for dev, staging, and prod environments.

## Scaling Strategy

- Cluster autoscaler manages node scaling based on resource usage.
- Horizontal Pod Autoscaler adjusts pod replicas based on CPU utilization.

## Usage

Apply manifests using kubectl:

```bash
kubectl apply -f namespaces.yaml
kubectl apply -f autoscaling.yaml
kubectl apply -f hpa.yaml
```
