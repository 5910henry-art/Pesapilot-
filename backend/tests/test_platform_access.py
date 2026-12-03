import unittest

from app.models.platform_access import (
    PLATFORM_ADMIN_ROLES,
    PLATFORM_ROLE_PERMISSIONS,
)


class PlatformAdminRoleTests(unittest.TestCase):

    def test_expected_platform_roles_are_defined(self):
        self.assertEqual(
            PLATFORM_ADMIN_ROLES,
            frozenset({
                "owner",
                "super_admin",
                "finance_admin",
                "support_admin",
                "compliance_admin",
            }),
        )

    def test_owner_is_not_limited_by_admin_permission_matrix(self):
        self.assertNotIn("owner", PLATFORM_ROLE_PERMISSIONS)

    def test_super_admin_has_operational_management_but_read_only_finance(self):
        permissions = PLATFORM_ROLE_PERMISSIONS["super_admin"]
        for permission in (
            "products.manage",
            "applications.manage",
            "loans.manage",
            "collections.manage",
        ):
            self.assertIn(permission, permissions)

        for permission in (
            "funding.view",
            "accounting.view",
            "verification.view",
        ):
            self.assertIn(permission, permissions)

        for permission in (
            "funding.manage",
            "accounting.manage",
            "verification.manage",
            "audit.view",
        ):
            self.assertNotIn(permission, permissions)

    def test_finance_admin_can_manage_finance_and_collections_only(self):
        permissions = PLATFORM_ROLE_PERMISSIONS["finance_admin"]
        for permission in (
            "accounting.manage",
            "funding.manage",
            "collections.manage",
        ):
            self.assertIn(permission, permissions)

        for permission in (
            "products.view",
            "products.manage",
            "applications.manage",
            "loans.manage",
            "verification.manage",
            "audit.view",
        ):
            self.assertNotIn(permission, permissions)

    def test_support_admin_has_read_only_operational_access(self):
        permissions = PLATFORM_ROLE_PERMISSIONS["support_admin"]
        for permission in (
            "overview.view",
            "reports.view",
            "products.view",
            "applications.view",
            "loans.view",
            "collections.view",
            "verification.view",
        ):
            self.assertIn(permission, permissions)

        for permission in (
            "products.manage",
            "applications.manage",
            "loans.manage",
            "collections.manage",
            "funding.view",
            "accounting.view",
            "verification.manage",
        ):
            self.assertNotIn(permission, permissions)

    def test_compliance_admin_has_read_only_operations_and_verification_management(self):
        permissions = PLATFORM_ROLE_PERMISSIONS["compliance_admin"]
        for permission in (
            "overview.view",
            "reports.view",
            "applications.view",
            "loans.view",
            "collections.view",
            "funding.view",
            "accounting.view",
            "verification.view",
            "verification.manage",
            "audit.view",
        ):
            self.assertIn(permission, permissions)

        for permission in (
            "applications.manage",
            "loans.manage",
            "collections.manage",
            "funding.manage",
            "accounting.manage",
        ):
            self.assertNotIn(permission, permissions)
