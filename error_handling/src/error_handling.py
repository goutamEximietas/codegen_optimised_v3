import logging
import uuid
from fastapi import Request, HTTPException
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware

class ErrorHandlingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        trace_id = str(uuid.uuid4())
        try:
            response = await call_next(request)
            return response
        except HTTPException as exc:
            logging.error(f"TraceId: {trace_id} - HTTPException: {exc.detail}")
            return JSONResponse(
                status_code=exc.status_code,
                content={"code": str(exc.status_code), "message": exc.detail, "traceId": trace_id},
            )
        except Exception as exc:
            logging.error(f"TraceId: {trace_id} - Unexpected error: {str(exc)}")
            return JSONResponse(
                status_code=500,
                content={"code": "internal_error", "message": "Internal server error", "traceId": trace_id},
            )

# Example retry decorator
import time
import functools

def retry(exceptions, tries=3, delay=1, backoff=2):
    def decorator_retry(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            _tries, _delay = tries, delay
            while _tries > 1:
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    logging.warning(f"Retry due to {e}, tries left: {_tries-1}")
                    time.sleep(_delay)
                    _tries -= 1
                    _delay *= backoff
            return func(*args, **kwargs)
        return wrapper
    return decorator_retry
