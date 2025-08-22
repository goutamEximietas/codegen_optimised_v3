# Task Service Helm Chart

This Helm chart deploys the Task Service microservice.

## Usage

To install the chart:

```bash
helm install my-task-service ./task-service
```

## Configuration

The following table lists the configurable parameters of the Task Service chart and their default values:

| Parameter           | Description                       | Default           |
|---------------------|---------------------------------|-------------------|
| replicaCount        | Number of replicas               | 2                 |
| image.repository    | Docker image repository          | task-service      |
| image.tag           | Docker image tag                 | latest            |
| image.pullPolicy    | Image pull policy                | IfNotPresent      |
| service.type        | Kubernetes service type          | ClusterIP         |
| service.port        | Service port                    | 80                |
| resources.limits.cpu | CPU limit                      | 500m              |
| resources.limits.memory | Memory limit                | 512Mi             |
| resources.requests.cpu | CPU request                  | 250m              |
| resources.requests.memory | Memory request            | 256Mi             |

## Deployment

The chart deploys a Deployment and a Service for the Task Service.

## License

MIT
