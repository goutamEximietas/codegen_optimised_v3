# CI/CD Pipeline

This directory contains the CI/CD pipeline configuration for the task management application.

## Pipeline Stages

- **lint**: Code linting to enforce style and quality.
- **sast**: Static Application Security Testing.
- **test**: Unit and integration tests.
- **deploy**: Deployment to Kubernetes cluster.

## Usage

The pipeline is defined in `pipeline.yaml` and can be used with GitLab CI or adapted for other CI systems.
