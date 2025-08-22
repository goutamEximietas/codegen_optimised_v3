"""
Example Python script demonstrating Redis caching strategy for inventory items and session management.
"""
import redis
import time

# Redis connection
r = redis.Redis(host='localhost', port=6379, password='your_redis_password_here', decode_responses=True)

# Cache keys
INVENTORY_CACHE_KEY = 'inventory:item:'
SESSION_CACHE_KEY = 'session:user:'

# Cache TTLs in seconds
INVENTORY_TTL = 3600  # 1 hour
SESSION_TTL = 1800    # 30 minutes

# Function to cache inventory item

def cache_inventory_item(item_id, item_data):
    key = INVENTORY_CACHE_KEY + str(item_id)
    r.hmset(key, item_data)
    r.expire(key, INVENTORY_TTL)

# Function to get cached inventory item

def get_cached_inventory_item(item_id):
    key = INVENTORY_CACHE_KEY + str(item_id)
    return r.hgetall(key)

# Function to cache session data

def cache_session(user_id, session_data):
    key = SESSION_CACHE_KEY + str(user_id)
    r.hmset(key, session_data)
    r.expire(key, SESSION_TTL)

# Function to get cached session data

def get_cached_session(user_id):
    key = SESSION_CACHE_KEY + str(user_id)
    return r.hgetall(key)

# Example usage
if __name__ == '__main__':
    # Cache inventory item
    cache_inventory_item(101, {'sku': 'SKU101', 'quantity': '50', 'location': 'A1'})
    print('Cached inventory item:', get_cached_inventory_item(101))

    # Cache session
    cache_session(1, {'token': 'abc123', 'expires': str(time.time() + SESSION_TTL)})
    print('Cached session data:', get_cached_session(1))
