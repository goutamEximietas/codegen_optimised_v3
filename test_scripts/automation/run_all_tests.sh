#!/bin/bash

# Script to run all tests: unit, integration, load, e2e, security

# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration

# Run load tests
python3 test_scripts/load_performance/load_test_locustfile.py &

# Run E2E tests
npx cypress run

# Run security tests
npm run test:security

# Wait for background load test to finish
wait

# Generate reports
npm run test:report
