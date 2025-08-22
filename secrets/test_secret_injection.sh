#!/bin/bash

# Test script to verify secret injection in task-service pod

NAMESPACE=dev
POD_NAME=$(kubectl get pods -n $NAMESPACE -l app=task-service -o jsonpath='{.items[0].metadata.name}')

if [ -z "$POD_NAME" ]; then
  echo "No task-service pod found in namespace $NAMESPACE"
  exit 1
fi

SECRET_VALUE=$(kubectl exec -n $NAMESPACE $POD_NAME -- printenv DB_PASSWORD)

if [ "$SECRET_VALUE" == "password123" ]; then
  echo "Secret injection test passed."
  exit 0
else
  echo "Secret injection test failed. Expected 'password123', got '$SECRET_VALUE'"
  exit 1
fi
