"""Admin authentication endpoints."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from app.core.security import (
    SlidingWindowRateLimiter,
    create_access_token,
    require_admin_token,
    verify_password,
)
from app.db.models import AdminUser, get_db
from app.schemas import AdminUserOut, LoginRequest, TokenResponse

router = APIRouter(prefix="/api/v1/auth", tags=["auth"])
_login_limiter = SlidingWindowRateLimiter(max_requests=10, window_seconds=300)


def _client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest, request: Request, db: Session = Depends(get_db)):
    ip = _client_ip(request)
    if not _login_limiter.check(ip):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many login attempts. Please wait a few minutes and try again.",
        )

    user = (
        db.query(AdminUser)
        .filter(AdminUser.email == payload.email.lower().strip())
        .first()
    )
    if not user or not user.is_active or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    token = create_access_token(
        subject=user.id,
        extra={"email": user.email, "role": user.role},
    )
    return TokenResponse(access_token=token, user=AdminUserOut.model_validate(user))


@router.get("/me", response_model=AdminUserOut)
def get_current_admin(
    token_payload: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    user = db.query(AdminUser).filter(AdminUser.id == token_payload.get("sub")).first()
    if not user or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Administrator account not found or inactive.",
        )
    return AdminUserOut.model_validate(user)
