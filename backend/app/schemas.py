"""Pydantic v2 request and response schemas for TRIORRA TECHNOLOGIES API."""

from __future__ import annotations

from datetime import datetime
from typing import Literal, Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field


# --- Auth ---
class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=128)


class AdminUserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    email: str
    full_name: str
    role: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: AdminUserOut


# --- Contact Inquiries ---
class ContactInquiryCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    company_name: str = Field(default="", max_length=160)
    service_required: str = Field(min_length=2, max_length=120)
    project_budget: str = Field(default="", max_length=80)
    message: str = Field(min_length=15, max_length=4000)
    website: str = Field(default="", max_length=200)  # Honeypot


class ContactInquiryUpdate(BaseModel):
    status: Optional[Literal["new", "in_review", "responded", "archived"]] = None
    admin_notes: Optional[str] = Field(default=None, max_length=2000)


class ContactInquiryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    full_name: str
    email: str
    company_name: Optional[str]
    service_required: str
    project_budget: Optional[str]
    message: str
    ip_address: Optional[str]
    status: str
    admin_notes: Optional[str]
    created_at: datetime


# --- Services ---
class ServicePayload(BaseModel):
    slug: str = Field(min_length=2, max_length=100, pattern=r"^[a-z0-9-]+$")
    title: str = Field(min_length=2, max_length=160)
    short_label: str = Field(min_length=2, max_length=120)
    icon_key: str = Field(default="code", max_length=40)
    short_description: str = Field(min_length=10, max_length=600)
    overview: str = Field(min_length=10, max_length=2000)
    capabilities: list[str] = Field(default_factory=list)
    technologies: list[str] = Field(default_factory=list)
    benefits: list[str] = Field(default_factory=list)
    sort_order: int = 0
    is_featured: bool = True
    is_published: bool = True


class ServiceOut(ServicePayload):
    model_config = ConfigDict(from_attributes=True)

    id: str
    updated_at: datetime


# --- Projects ---
class ProjectPayload(BaseModel):
    slug: str = Field(min_length=2, max_length=140, pattern=r"^[a-z0-9-]+$")
    title: str = Field(min_length=2, max_length=200)
    category: str = Field(min_length=2, max_length=80)
    is_demonstration: bool = True
    summary: str = Field(min_length=10, max_length=600)
    description: str = Field(min_length=10, max_length=4000)
    architecture_highlights: list[str] = Field(default_factory=list)
    technologies: list[str] = Field(default_factory=list)
    accent_color: Literal["blue", "cyan", "indigo"] = "blue"
    visual_type: Literal[
        "neural-ops",
        "multi-tenant",
        "commerce-core",
        "field-sync",
        "workflow-mesh",
        "vision-qc",
    ] = "neural-ops"
    image_url: Optional[str] = Field(default=None, max_length=1000)
    live_demo_url: Optional[str] = Field(default=None, max_length=1000)
    github_url: Optional[str] = Field(default=None, max_length=1000)
    is_published: bool = True
    sort_order: int = 0


class ProjectOut(ProjectPayload):
    model_config = ConfigDict(from_attributes=True)

    id: str
    created_at: datetime
    updated_at: datetime


# --- Team / Founders ---
class TeamMemberPayload(BaseModel):
    slot_label: str = Field(min_length=2, max_length=60)
    name: str = Field(min_length=2, max_length=140)
    role: str = Field(min_length=2, max_length=160)
    pillar: str = Field(default="", max_length=140)
    photo_url: str = Field(default="", max_length=1000)
    bio: str = Field(default="", max_length=2000)
    is_founder: bool = True
    sort_order: int = 0


class TeamMemberOut(TeamMemberPayload):
    model_config = ConfigDict(from_attributes=True)

    id: str
    updated_at: datetime


# --- Blog Posts ---
class BlogPostPayload(BaseModel):
    slug: str = Field(min_length=2, max_length=160, pattern=r"^[a-z0-9-]+$")
    title: str = Field(min_length=3, max_length=220)
    excerpt: str = Field(min_length=10, max_length=800)
    content: str = Field(min_length=20, max_length=30000)
    category: str = Field(default="Engineering", max_length=80)
    cover_image_url: Optional[str] = Field(default=None, max_length=1000)
    author_label: str = Field(default="TRIORRA Engineering Team", max_length=120)
    status: Literal["draft", "published"] = "published"


class BlogPostOut(BlogPostPayload):
    model_config = ConfigDict(from_attributes=True)

    id: str
    published_at: Optional[datetime]
    created_at: datetime
    updated_at: datetime


# --- Company Info ---
class CompanySettingsUpdate(BaseModel):
    settings: dict[str, str]


# --- Media Assets ---
class MediaAssetOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    filename: str
    original_name: str
    content_type: str
    size_bytes: int
    url: str
    created_at: datetime
