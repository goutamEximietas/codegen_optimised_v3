# Archival Strategy for Large Datasets

## Overview
This document outlines the archival strategy for large datasets including Orders and Stock Adjustments to complement indexing and partitioning strategies.

## Archival Criteria
- Data older than 2 years will be considered for archival.
- Archived data will be moved to cost-effective storage solutions.

## Retention Periods
- Active data retained in primary database for 2 years.
- Archived data retained for an additional 5 years for compliance.

## Archival Process
- Monthly batch jobs to identify and move eligible data.
- Use ETL tools or custom scripts to export data to archival storage (e.g., S3).
- Remove archived data from primary database partitions.

## Automation
- Schedule archival jobs during low-usage periods.
- Maintain logs and audit trails of archival operations.

## Access to Archived Data
- Provide mechanisms to restore archived data if needed.
- Document retrieval procedures.

## Compliance
- Ensure archival meets data residency and security requirements.

## Monitoring
- Monitor archival job success and storage usage.

---

For implementation details, coordinate with database and infrastructure teams.
