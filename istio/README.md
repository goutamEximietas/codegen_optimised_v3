# Istio Service Mesh Setup

This directory contains manifests and configuration for Istio service mesh deployment.

## Base Installation

- `base-install.yaml`: IstioOperator manifest for base Istio installation.

## Security Policies

- `jwt-policy.yaml`: RequestAuthentication resource for JWT validation.
- `authorization-policy.yaml`: AuthorizationPolicy resource for access control.

## Usage

Apply manifests using kubectl:

```bash
kubectl apply -f base-install.yaml
kubectl apply -f jwt-policy.yaml
kubectl apply -f authorization-policy.yaml
```

Ensure Istio control plane is running and configured correctly.
