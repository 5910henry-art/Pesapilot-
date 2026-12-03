"""Authorization guards for PesaPilot platform administration."""

from functools import wraps
from uuid import UUID

from flask import jsonify
from flask_jwt_extended import get_jwt_identity, jwt_required

from app.extensions import db
from app.models import PlatformAdmin, User
from app.models.platform_access import PLATFORM_ROLE_PERMISSIONS


def _active_platform_admin():
    """Return the authenticated active user and platform access record."""
    try:
        user_id = UUID(str(get_jwt_identity()))
    except (ValueError, TypeError, AttributeError):
        return None, None, (
            jsonify({
                "success": False,
                "message": "Invalid authentication identity.",
            }),
            401,
        )

    user = db.session.get(User, user_id)

    if user is None or not user.is_active:
        return None, None, (
            jsonify({
                "success": False,
                "message": "Active user account required.",
            }),
            403,
        )

    permission = db.session.get(PlatformAdmin, user.id)

    if permission is None or not permission.is_active:
        return user, None, (
            jsonify({
                "success": False,
                "message": "Active platform administrator access required.",
            }),
            403,
        )

    return user, permission, None


def platform_owner_required():
    """Require an active platform owner."""

    def decorator(view):
        @wraps(view)
        @jwt_required()
        def wrapped(*args, **kwargs):
            user, permission, error = _active_platform_admin()

            if error:
                return error

            if permission.role != "owner":
                return jsonify({
                    "success": False,
                    "message": "Platform owner access required.",
                }), 403

            return view(*args, **kwargs)

        return wrapped

    return decorator


def platform_permission_required(required_permission):
    """Require a platform permission; owners retain full access."""

    def decorator(view):
        @wraps(view)
        @jwt_required()
        def wrapped(*args, **kwargs):
            user, permission, error = _active_platform_admin()

            if error:
                return error

            if permission.role == "owner":
                return view(*args, **kwargs)

            role_permissions = PLATFORM_ROLE_PERMISSIONS.get(
                permission.role, frozenset()
            )

            if required_permission not in role_permissions:
                return jsonify({
                    "success": False,
                    "message": "You do not have permission to perform this action.",
                }), 403

            return view(*args, **kwargs)

        return wrapped

    return decorator
