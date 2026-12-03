"""Database-backed access control for PesaPilot platform administrators."""

from datetime import datetime, timezone
from uuid import UUID

from sqlalchemy import CheckConstraint, ForeignKey, String, Boolean, DateTime
from sqlalchemy.orm import Mapped, mapped_column

from ..extensions import db


PLATFORM_ROLE_PERMISSIONS = {
    "super_admin": frozenset({
        "overview.view", "reports.view",
        "products.view", "products.manage",
        "applications.view", "applications.manage",
        "loans.view", "loans.manage",
        "collections.view", "collections.manage",
        "funding.view", "accounting.view",
        "verification.view",
    }),
    "finance_admin": frozenset({
        "overview.view", "reports.view",
        "applications.view", "loans.view",
        "collections.view", "collections.manage",
        "funding.view", "funding.manage",
        "accounting.view", "accounting.manage",
    }),
    "support_admin": frozenset({
        "overview.view", "reports.view",
        "products.view", "applications.view",
        "loans.view", "collections.view",
        "verification.view",
    }),
    "compliance_admin": frozenset({
        "overview.view", "reports.view",
        "applications.view", "loans.view",
        "collections.view", "funding.view",
        "accounting.view",
        "verification.view", "verification.manage",
        "audit.view",
    }),
}


PLATFORM_ADMIN_ROLES = frozenset({
    "owner",
    *PLATFORM_ROLE_PERMISSIONS.keys(),
})


class PlatformAdmin(db.Model):
    """Grants platform-level administrative access to a user."""

    __tablename__ = "platform_admins"

    user_id: Mapped[UUID] = mapped_column(
        db.Uuid(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        primary_key=True,
    )

    role: Mapped[str] = mapped_column(
        String(30),
        nullable=False,
        default="owner",
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
    )

    granted_by: Mapped[UUID | None] = mapped_column(
        db.Uuid(as_uuid=True),
        ForeignKey("users.id", ondelete="SET NULL"),
        nullable=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    __table_args__ = (
        CheckConstraint(
            "role IN ('owner', 'super_admin', 'finance_admin', "
            "'support_admin', 'compliance_admin')",
            name="ck_platform_admin_role",
        ),
    )
