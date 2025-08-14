import time
from typing import Callable, Optional

import redis
import structlog
from app.config import settings
from fastapi import HTTPException, Request, Response
from starlette.middleware.base import BaseHTTPMiddleware

logger = structlog.get_logger()

# Redis connection for rate limiting
redis_client = redis.from_url(settings.redis_url, decode_responses=True)


class RateLimitMiddleware(BaseHTTPMiddleware):
    """Rate limiting middleware using Redis"""

    def __init__(self, app, requests_per_window: Optional[int] = None, window_seconds: Optional[int] = None):
        super().__init__(app)
        self.requests_per_window = requests_per_window or settings.rate_limit_requests
        self.window_seconds = window_seconds or settings.rate_limit_window

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        # Skip rate limiting for health checks
        if request.url.path in ["/health/live", "/health/ready", "/metrics"]:
            return await call_next(request)

        # Get client identifier
        client_ip = request.client.host if request.client else "unknown"

        # Check rate limit
        if await self._is_rate_limited(client_ip):
            logger.warning("rate_limit_exceeded", client_ip=client_ip)
            raise HTTPException(
                status_code=429,
                detail="Rate limit exceeded. Please try again later.",
                headers={"Retry-After": str(self.window_seconds)}
            )

        return await call_next(request)

    async def _is_rate_limited(self, client_ip: str) -> bool:
        """Check if client is rate limited using sliding window"""
        try:
            key = f"rate_limit:{client_ip}"
            current_time = int(time.time())
            window_start = current_time - self.window_seconds

            # Remove old entries
            redis_client.zremrangebyscore(key, 0, window_start)

            # Count current requests
            current_requests = redis_client.zcard(key)

            if current_requests >= self.requests_per_window:
                return True

            # Add current request
            redis_client.zadd(key, {str(current_time): current_time})
            redis_client.expire(key, self.window_seconds)

            return False

        except Exception as e:
            logger.error("rate_limit_error", error=str(e))
            # Fail open - allow request if Redis is down
            return False
