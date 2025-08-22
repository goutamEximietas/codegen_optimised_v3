# Offline Sync Mechanism

## Overview
- Offline data entry is supported using localForage for local storage
- Orders entered offline are queued locally
- Sync service attempts to send queued orders when network is available
- Failed sync attempts are retried on next online event

## Conflict Resolution
- Basic retry mechanism for failed requests
- Orders not successfully synced remain in queue

## Usage
- OfflineDataEntry component manages offline data entry and sync status
