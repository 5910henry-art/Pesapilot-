"""Add scoped platform administrator roles."""

from alembic import op
import sqlalchemy as sa


revision = "8c2f4a91d730"
down_revision = "64991476c864"
branch_labels = None
depends_on = None


def upgrade():
    with op.batch_alter_table("platform_admins") as batch_op:
        batch_op.drop_constraint(
            "ck_platform_admin_role",
            type_="check",
        )
        batch_op.create_check_constraint(
            "ck_platform_admin_role",
            "role IN ('owner', 'super_admin', 'finance_admin', "
            "'support_admin', 'compliance_admin')",
        )


def downgrade():
    connection = op.get_bind()
    scoped_admins = connection.execute(
        sa.text(
            "SELECT COUNT(*) FROM platform_admins "
            "WHERE role <> 'owner'"
        )
    ).scalar_one()

    if scoped_admins:
        raise RuntimeError(
            "Cannot downgrade while scoped platform administrators exist. "
            "Revoke or reassign them explicitly first."
        )

    with op.batch_alter_table("platform_admins") as batch_op:
        batch_op.drop_constraint(
            "ck_platform_admin_role",
            type_="check",
        )
        batch_op.create_check_constraint(
            "ck_platform_admin_role",
            "role IN ('owner', 'admin')",
        )
