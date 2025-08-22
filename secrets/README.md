# Secrets Management

This directory contains scripts and configuration for integrating secrets management using AWS Secrets Manager or HashiCorp Vault.

## Approach

- Use Kubernetes External Secrets or Vault Agent Injector for secure secrets injection into pods.
- Secrets are stored securely and injected as environment variables or files.
- Access policies are managed via IAM roles or Vault policies.

## Next Steps

- Implement scripts and manifests for secrets injection.
- Document usage and security considerations.
