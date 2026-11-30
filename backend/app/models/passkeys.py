import uuid

from datetime import datetime, timezone

from sqlalchemy import (
    ForeignKey,
    String,
    LargeBinary,
    BigInteger,
    DateTime,
    JSON,
    CheckConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column

from ..extensions import db


def utc_now():
    return datetime.now(timezone.utc)


class UserPasskey(db.Model):
    __tablename__ = "user_passkeys"

    id: Mapped[uuid.UUID] = mapped_column(
        db.Uuid(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    user_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    credential_id: Mapped[str] = mapped_column(
        String(1024),
        unique=True,
        nullable=False,
    )

    public_key: Mapped[bytes] = mapped_column(
        LargeBinary,
        nullable=False,
    )

    sign_count: Mapped[int] = mapped_column(
        BigInteger,
        default=0,
        nullable=False,
    )

    transports: Mapped[list | None] = mapped_column(
        JSON,
        nullable=True,
    )

    name: Mapped[str] = mapped_column(
        String(100),
        default="My passkey",
        nullable=False,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now,
        nullable=False,
    )

    last_used_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )


class WebAuthnChallenge(db.Model):
    __tablename__ = "webauthn_challenges"

    id: Mapped[uuid.UUID] = mapped_column(
        db.Uuid(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    user_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=True,
        index=True,
    )

    challenge: Mapped[str] = mapped_column(
        String(512),
        unique=True,
        nullable=False,
    )

    purpose: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
    )

    expires_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
    )

    consumed_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now,
        nullable=False,
    )

    __table_args__ = (
        CheckConstraint(
            "purpose IN ('registration', 'authentication')",
            name="ck_webauthn_challenge_purpose",
        ),
    )
