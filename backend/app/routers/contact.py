"""Public contact inquiry submission and admin inquiry management."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from app.core.security import SlidingWindowRateLimiter, require_admin_token
from app.db.models import ContactInquiry, get_db
from app.schemas import (
    ContactInquiryCreate,
    ContactInquiryOut,
    ContactInquiryUpdate,
)

router = APIRouter(tags=["contact"])
_contact_limiter = SlidingWindowRateLimiter(max_requests=5, window_seconds=600)


def _client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


@router.post("/api/v1/contact", status_code=status.HTTP_201_CREATED)
def submit_contact_inquiry(
    payload: ContactInquiryCreate,
    request: Request,
    db: Session = Depends(get_db),
):
    ip = _client_ip(request)
    if not _contact_limiter.check(ip):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many inquiries sent from this network. Please wait a few minutes and try again.",
        )

    # Honeypot spam check: silently accept without persisting
    if payload.website and payload.website.strip():
        return {
            "ok": True,
            "inquiryId": None,
            "message": "Thank you. Your inquiry has been received.",
        }

    inquiry = ContactInquiry(
        full_name=payload.full_name.strip(),
        email=payload.email.lower().strip(),
        company_name=payload.company_name.strip() or None,
        service_required=payload.service_required.strip(),
        project_budget=payload.project_budget.strip() or None,
        message=payload.message.strip(),
        ip_address=ip,
        user_agent=request.headers.get("user-agent", "unknown")[:500],
        status="new",
    )
    db.add(inquiry)
    db.commit()
    db.refresh(inquiry)

    return {
        "ok": True,
        "inquiryId": inquiry.id,
        "message": "Thank you for reaching out to TRIORRA TECHNOLOGIES. Your inquiry has been securely recorded.",
    }


@router.get("/api/v1/admin/inquiries", response_model=list[ContactInquiryOut])
def list_inquiries(
    status_filter: str | None = None,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    query = db.query(ContactInquiry)
    if status_filter and status_filter != "all":
        query = query.filter(ContactInquiry.status == status_filter)
    return query.order_by(ContactInquiry.created_at.desc()).all()


@router.patch("/api/v1/admin/inquiries/{inquiry_id}", response_model=ContactInquiryOut)
def update_inquiry(
    inquiry_id: str,
    payload: ContactInquiryUpdate,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    inquiry = db.query(ContactInquiry).filter(ContactInquiry.id == inquiry_id).first()
    if not inquiry:
        raise HTTPException(status_code=404, detail="Inquiry not found.")

    if payload.status is not None:
        inquiry.status = payload.status
    if payload.admin_notes is not None:
        inquiry.admin_notes = payload.admin_notes

    db.commit()
    db.refresh(inquiry)
    return inquiry


@router.delete("/api/v1/admin/inquiries/{inquiry_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_inquiry(
    inquiry_id: str,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    inquiry = db.query(ContactInquiry).filter(ContactInquiry.id == inquiry_id).first()
    if not inquiry:
        raise HTTPException(status_code=404, detail="Inquiry not found.")
    db.delete(inquiry)
    db.commit()
