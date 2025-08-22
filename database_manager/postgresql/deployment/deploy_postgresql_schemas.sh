#!/bin/bash
# Deployment script for PostgreSQL schemas and stored procedures

set -e

PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGDATABASE=task_management

SCHEMA_FILE="../../senior_database_engineer/postgresql/01_create_schemas.sql"
PROCEDURES_FILE="../../senior_database_engineer/postgresql/02_stored_procedures.sql"

# Function to deploy schema
function deploy_schema() {
    echo "Deploying PostgreSQL schema from $SCHEMA_FILE..."
    psql -h $PGHOST -p $PGPORT -U $PGUSER -d $PGDATABASE -f $SCHEMA_FILE
}

# Function to deploy stored procedures
function deploy_procedures() {
    echo "Deploying stored procedures from $PROCEDURES_FILE..."
    psql -h $PGHOST -p $PGPORT -U $PGUSER -d $PGDATABASE -f $PROCEDURES_FILE
}

# Deployment process
{
    deploy_schema
    deploy_procedures
} || {
    echo "Deployment failed. Rolling back..."
    # Rollback logic can be implemented here if needed
    exit 1
}

echo "Deployment completed successfully."