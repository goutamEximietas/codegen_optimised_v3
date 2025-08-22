# Redis Caching Strategy for Task Management Application

## Overview
This document outlines the caching strategy for inventory items and session management using Redis.

## Caching Policies
- Inventory items are cached to reduce database load and improve read performance.
- Session data is cached for quick authentication and user state management.

## Eviction Policy
- Redis is configured with `allkeys-lru` eviction policy.
- This policy evicts the least recently used keys when max memory is reached.

## Expiration Times (TTL)
- Inventory items cache TTL: 1 hour (3600 seconds).
- Session data cache TTL: 30 minutes (1800 seconds).
- TTLs are set at the application level when setting keys.

## Security
- Redis requires password authentication.
- Bound to localhost to restrict external access.

## Configuration Highlights
- Max memory set to 512MB.
- Persistence enabled with RDB snapshots and AOF for durability.

## Session Management
- Sessions are stored with keys prefixed by `session:user:`.
- Expiration ensures stale sessions are removed automatically.

## Inventory Caching
- Inventory items cached with keys prefixed by `inventory:item:`.
- Cache updated on inventory changes via application logic.

## Monitoring and Maintenance
- Monitor cache hit/miss rates.
- Adjust TTL and max memory based on usage patterns.

## Testing
- Use provided Python scripts to test caching and expiration.
- Validate eviction behavior under memory pressure.

---

For detailed configuration, refer to `redis_cache_config.conf` and caching implementation scripts.
