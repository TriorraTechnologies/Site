"""Secure image and project asset upload endpoints."""

from __future__ import annotations

import uuid
from pathlib import Path
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import require_admin_token
from app.db.models import MediaAsset, get_db
from app.schemas import MediaAssetOut

router = APIRouter(prefix="/api/v1/admin/uploads", tags=["uploads"])

ALLOWED_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}
ALLOWED_CONTENT_TYPES = {
    "image/png",
    "image/jpeg",
    "image/webp",
    "image/gif",
    "image/svg+xml",
}


@router.get("", response_model=list[MediaAssetOut])
def list_media_assets(
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    return db.query(MediaAsset).order_by(MediaAsset.created_at.desc()).all()


@router.post("", response_model=MediaAssetOut, status_code=status.HTTP_201_CREATED)
async def upload_media_asset(
    file: UploadFile = File(...),
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    settings = get_settings()
    original_name = Path(file.filename or "asset").name
    ext = Path(original_name).suffix.lower()

    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported file extension '{ext}'. Allowed: {', '.join(sorted(ALLOWED_EXTENSIONS))}.",
        )
    if file.content_type and file.content_type.lower() not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported media content type.",
        )

    raw_bytes = await file.read()
    if len(raw_bytes) == 0:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")
    if len(raw_bytes) > settings.max_upload_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="File exceeds maximum allowed size of 5 MB.",
        )

    upload_dir = Path(settings.upload_dir)
    upload_dir.mkdir(parents=True, exist_ok=True)
    stored_name = f"{uuid.uuid4().hex}{ext}"
    target_path = upload_dir / stored_name
    target_path.write_bytes(raw_bytes)

    asset = MediaAsset(
        filename=stored_name,
        original_name=original_name[:255],
        content_type=file.content_type or "application/octet-stream",
        size_bytes=len(raw_bytes),
        url=f"/api/media/{stored_name}",
    )
    db.add(asset)
    db.commit()
    db.refresh(asset)
    return asset


@router.delete("/{asset_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_media_asset(
    asset_id: str,
    _admin: dict = Depends(require_admin_token),
    db: Session = Depends(get_db),
):
    settings = get_settings()
    asset = db.query(MediaAsset).filter(MediaAsset.id == asset_id).first()
    if not asset:
        raise HTTPException(status_code=404, detail="Media asset not found.")

    file_path = Path(settings.upload_dir) / Path(asset.filename).name
    if file_path.exists():
        file_path.unlink(missing_ok=True)

    db.delete(asset)
    db.commit()
