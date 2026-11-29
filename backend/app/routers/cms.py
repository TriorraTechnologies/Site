"""Public & Admin CRUD endpoints for Services, Projects, Team, Blog, and Company Info."""

from __future__ import annotations

from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import require_admin_token
from app.db.models import (
    BlogPost,
    CompanySetting,
    ContactInquiry,
    MediaAsset,
    ProjectItem,
    ServiceItem,
    TeamMember,
    get_db,
)
from app.schemas import (
    BlogPostOut,
    BlogPostPayload,
    CompanySettingsUpdate,
    ProjectOut,
    ProjectPayload,
    ServiceOut,
    ServicePayload,
    TeamMemberOut,
    TeamMemberPayload,
)

router = APIRouter(tags=["cms"])


# ---------------------------------------------------------------------------
# Admin Overview Stats
# ---------------------------------------------------------------------------
@router.get("/api/v1/admin/stats")
def get_admin_stats(
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    return {
        "total_projects": db.query(ProjectItem).count(),
        "published_projects": db.query(ProjectItem).filter(ProjectItem.is_published.is_(True)).count(),
        "total_services": db.query(ServiceItem).count(),
        "total_blog_posts": db.query(BlogPost).count(),
        "published_blog_posts": db.query(BlogPost).filter(BlogPost.status == "published").count(),
        "total_team_members": db.query(TeamMember).count(),
        "total_inquiries": db.query(ContactInquiry).count(),
        "new_inquiries": db.query(ContactInquiry).filter(ContactInquiry.status == "new").count(),
        "total_media_assets": db.query(MediaAsset).count(),
    }


# ---------------------------------------------------------------------------
# Company Settings
# ---------------------------------------------------------------------------
@router.get("/api/v1/company")
def get_company_settings(db: Session = Depends(get_db)) -> dict[str, str]:
    rows = db.query(CompanySetting).all()
    return {row.key: row.value for row in rows}


@router.put("/api/v1/admin/company")
def update_company_settings(
    payload: CompanySettingsUpdate,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
) -> dict[str, str]:
    for key, value in payload.settings.items():
        clean_key = key.strip()[:80]
        if not clean_key:
            continue
        existing = db.query(CompanySetting).filter(CompanySetting.key == clean_key).first()
        if existing:
            existing.value = value
        else:
            db.add(CompanySetting(key=clean_key, value=value))
    db.commit()
    rows = db.query(CompanySetting).all()
    return {row.key: row.value for row in rows}


# ---------------------------------------------------------------------------
# Services
# ---------------------------------------------------------------------------
@router.get("/api/v1/services", response_model=list[ServiceOut])
def list_public_services(db: Session = Depends(get_db)):
    return (
        db.query(ServiceItem)
        .filter(ServiceItem.is_published.is_(True))
        .order_by(ServiceItem.sort_order.asc(), ServiceItem.title.asc())
        .all()
    )


@router.get("/api/v1/admin/services", response_model=list[ServiceOut])
def list_admin_services(
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    return db.query(ServiceItem).order_by(ServiceItem.sort_order.asc(), ServiceItem.title.asc()).all()


@router.post("/api/v1/admin/services", response_model=ServiceOut, status_code=status.HTTP_201_CREATED)
def create_service(
    payload: ServicePayload,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    if db.query(ServiceItem).filter(ServiceItem.slug == payload.slug).first():
        raise HTTPException(status_code=409, detail="A service with this slug already exists.")
    item = ServiceItem(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/api/v1/admin/services/{service_id}", response_model=ServiceOut)
def update_service(
    service_id: str,
    payload: ServicePayload,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    item = db.query(ServiceItem).filter(ServiceItem.id == service_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Service not found.")
    conflict = (
        db.query(ServiceItem)
        .filter(ServiceItem.slug == payload.slug, ServiceItem.id != service_id)
        .first()
    )
    if conflict:
        raise HTTPException(status_code=409, detail="Another service already uses this slug.")
    for field, val in payload.model_dump().items():
        setattr(item, field, val)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/api/v1/admin/services/{service_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_service(
    service_id: str,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    item = db.query(ServiceItem).filter(ServiceItem.id == service_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Service not found.")
    db.delete(item)
    db.commit()


# ---------------------------------------------------------------------------
# Projects / Portfolio
# ---------------------------------------------------------------------------
@router.get("/api/v1/projects", response_model=list[ProjectOut])
def list_public_projects(category: str | None = None, db: Session = Depends(get_db)):
    query = db.query(ProjectItem).filter(ProjectItem.is_published.is_(True))
    if category and category != "All":
        query = query.filter(ProjectItem.category == category)
    return query.order_by(ProjectItem.sort_order.asc(), ProjectItem.created_at.desc()).all()


@router.get("/api/v1/projects/{slug}", response_model=ProjectOut)
def get_public_project(slug: str, db: Session = Depends(get_db)):
    item = (
        db.query(ProjectItem)
        .filter(ProjectItem.slug == slug, ProjectItem.is_published.is_(True))
        .first()
    )
    if not item:
        raise HTTPException(status_code=404, detail="Project not found.")
    return item


@router.get("/api/v1/admin/projects", response_model=list[ProjectOut])
def list_admin_projects(
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    return db.query(ProjectItem).order_by(ProjectItem.sort_order.asc(), ProjectItem.created_at.desc()).all()


@router.post("/api/v1/admin/projects", response_model=ProjectOut, status_code=status.HTTP_201_CREATED)
def create_project(
    payload: ProjectPayload,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    if db.query(ProjectItem).filter(ProjectItem.slug == payload.slug).first():
        raise HTTPException(status_code=409, detail="A project with this slug already exists.")
    item = ProjectItem(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/api/v1/admin/projects/{project_id}", response_model=ProjectOut)
def update_project(
    project_id: str,
    payload: ProjectPayload,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    item = db.query(ProjectItem).filter(ProjectItem.id == project_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Project not found.")
    conflict = (
        db.query(ProjectItem)
        .filter(ProjectItem.slug == payload.slug, ProjectItem.id != project_id)
        .first()
    )
    if conflict:
        raise HTTPException(status_code=409, detail="Another project already uses this slug.")
    for field, val in payload.model_dump().items():
        setattr(item, field, val)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/api/v1/admin/projects/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_project(
    project_id: str,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    item = db.query(ProjectItem).filter(ProjectItem.id == project_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Project not found.")
    db.delete(item)
    db.commit()


# ---------------------------------------------------------------------------
# Team & Founder Profiles
# ---------------------------------------------------------------------------
@router.get("/api/v1/team", response_model=list[TeamMemberOut])
def list_public_team(db: Session = Depends(get_db)):
    return db.query(TeamMember).order_by(TeamMember.sort_order.asc(), TeamMember.created_at.asc()).all()


@router.post("/api/v1/admin/team", response_model=TeamMemberOut, status_code=status.HTTP_201_CREATED)
def create_team_member(
    payload: TeamMemberPayload,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    member = TeamMember(**payload.model_dump())
    db.add(member)
    db.commit()
    db.refresh(member)
    return member


@router.put("/api/v1/admin/team/{member_id}", response_model=TeamMemberOut)
def update_team_member(
    member_id: str,
    payload: TeamMemberPayload,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    member = db.query(TeamMember).filter(TeamMember.id == member_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Team member not found.")
    for field, val in payload.model_dump().items():
        setattr(member, field, val)
    db.commit()
    db.refresh(member)
    return member


@router.delete("/api/v1/admin/team/{member_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_team_member(
    member_id: str,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    member = db.query(TeamMember).filter(TeamMember.id == member_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Team member not found.")
    db.delete(member)
    db.commit()


# ---------------------------------------------------------------------------
# Blog / Insights
# ---------------------------------------------------------------------------
@router.get("/api/v1/blog", response_model=list[BlogPostOut])
def list_public_blog_posts(db: Session = Depends(get_db)):
    return (
        db.query(BlogPost)
        .filter(BlogPost.status == "published")
        .order_by(BlogPost.published_at.desc(), BlogPost.created_at.desc())
        .all()
    )


@router.get("/api/v1/blog/{slug}", response_model=BlogPostOut)
def get_public_blog_post(slug: str, db: Session = Depends(get_db)):
    post = (
        db.query(BlogPost)
        .filter(BlogPost.slug == slug, BlogPost.status == "published")
        .first()
    )
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found.")
    return post


@router.get("/api/v1/admin/blog", response_model=list[BlogPostOut])
def list_admin_blog_posts(
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    return db.query(BlogPost).order_by(BlogPost.created_at.desc()).all()


@router.post("/api/v1/admin/blog", response_model=BlogPostOut, status_code=status.HTTP_201_CREATED)
def create_blog_post(
    payload: BlogPostPayload,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    if db.query(BlogPost).filter(BlogPost.slug == payload.slug).first():
        raise HTTPException(status_code=409, detail="A blog post with this slug already exists.")
    published_at = datetime.now(timezone.utc) if payload.status == "published" else None
    post = BlogPost(**payload.model_dump(), published_at=published_at)
    db.add(post)
    db.commit()
    db.refresh(post)
    return post


@router.put("/api/v1/admin/blog/{post_id}", response_model=BlogPostOut)
def update_blog_post(
    post_id: str,
    payload: BlogPostPayload,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found.")
    conflict = (
        db.query(BlogPost)
        .filter(BlogPost.slug == payload.slug, BlogPost.id != post_id)
        .first()
    )
    if conflict:
        raise HTTPException(status_code=409, detail="Another blog post already uses this slug.")
    for field, val in payload.model_dump().items():
        setattr(post, field, val)
    if payload.status == "published" and post.published_at is None:
        post.published_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(post)
    return post


@router.delete("/api/v1/admin/blog/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_blog_post(
    post_id: str,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found.")
    db.delete(post)
    db.commit()
