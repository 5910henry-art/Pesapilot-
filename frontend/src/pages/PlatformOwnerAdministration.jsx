import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Navigate, useOutletContext } from "react-router-dom";
import { RefreshCw, ShieldCheck, UserPlus, UserX } from "lucide-react";
import { platformOwnerApi } from "../api/client";
import { AuthContext } from "../context/auth-context";
import { useToast } from "../context/ToastContext";

const roleDetails = {
  owner: {
    label: "Platform owner",
    description: "Full platform control, including administrator management and sensitive owner-only actions.",
  },
  super_admin: {
    label: "Super admin",
    description: "Manages platform operations, products, applications, loans and collections.",
  },
  finance_admin: {
    label: "Finance admin",
    description: "Manages funding, accounting and collections, and can review related applications and loan records.",
  },
  support_admin: {
    label: "Support admin",
    description: "Handles customer-facing support and reads operational records.",
  },
  compliance_admin: {
    label: "Compliance admin",
    description: "Oversees customer verification, audit visibility and compliance checks.",
  },
};

const permissionRows = [
  ["Overview and reports", "overview.view", null],
  ["Loan products", "products.view", "products.manage"],
  ["Applications", "applications.view", "applications.manage"],
  ["Loan portfolio", "loans.view", "loans.manage"],
  ["Collections", "collections.view", "collections.manage"],
  ["Funding and investors", "funding.view", "funding.manage"],
  ["Accounting", "accounting.view", "accounting.manage"],
  ["Customer verification", "verification.view", "verification.manage"],
  ["Audit history", "audit.view", null],
];

const roleOrder = [
  "owner",
  "super_admin",
  "finance_admin",
  "support_admin",
  "compliance_admin",
];

function accessLevel(role, viewPermission, managePermission) {
  if (role === "owner") return "Full";
  const permissions = {
    super_admin: [
      "overview.view", "reports.view", "products.view", "products.manage",
      "applications.view", "applications.manage", "loans.view", "loans.manage",
      "collections.view", "collections.manage", "funding.view", "accounting.view",
      "verification.view",
    ],
    finance_admin: [
      "overview.view", "reports.view", "applications.view", "loans.view",
      "collections.view", "collections.manage", "funding.view", "funding.manage",
      "accounting.view", "accounting.manage",
    ],
    support_admin: [
      "overview.view", "reports.view", "products.view", "applications.view",
      "loans.view", "collections.view", "verification.view",
    ],
    compliance_admin: [
      "overview.view", "reports.view", "applications.view", "loans.view",
      "collections.view", "funding.view", "accounting.view",
      "verification.view", "verification.manage", "audit.view",
    ],
  }[role] || [];

  if (managePermission && permissions.includes(managePermission)) return "Manage";
  if (viewPermission && permissions.includes(viewPermission)) return "Read";
  return "—";
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
}

export default function PlatformOwnerAdministration() {
  const access = useOutletContext() || {};
  const { user } = useContext(AuthContext) || {};
  const { showToast } = useToast();
  const [administrators, setAdministrators] = useState([]);
  const [roles, setRoles] = useState(roleOrder);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("support_admin");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  const loadAdministrators = useCallback(async () => {
    try {
      const data = await platformOwnerApi.listAdministrators();
      if (!data?.success) {
        throw new Error(data?.message || "Unable to load administrators.");
      }
      setAdministrators(data.administrators || []);
      setRoles(data.roles?.length ? data.roles : roleOrder);
      setError("");
      return true;
    } catch (requestError) {
      const message = requestError.message || "Unable to load administrators.";
      setError(message);
      showToast(message, { type: "error" });
      return false;
    }
  }, [showToast]);

  useEffect(() => {
    if (!access.is_owner) return undefined;

    let active = true;

    platformOwnerApi.listAdministrators()
      .then((data) => {
        if (!active) return;
        if (!data?.success) {
          throw new Error(data?.message || "Unable to load administrators.");
        }
        setAdministrators(data.administrators || []);
        setRoles(data.roles?.length ? data.roles : roleOrder);
        setError("");
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message || "Unable to load administrators.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [access.is_owner]);

  const activeCount = useMemo(
    () => administrators.filter((admin) => admin.is_active).length,
    [administrators],
  );

  const handleGrant = async (event) => {
    event.preventDefault();
    if (!email.trim()) return;

    setSaving(true);
    try {
      const data = await platformOwnerApi.grantAdministrator({
        email: email.trim(),
        role,
      });
      if (!data?.success) {
        throw new Error(data?.message || "Could not grant administrator access.");
      }
      setEmail("");
      showToast(data.message || "Administrator access granted.", { type: "success" });
      await loadAdministrators();
    } catch (requestError) {
      showToast(requestError.message || "Could not grant administrator access.", {
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (admin, changes) => {
    setUpdatingId(admin.user_id);
    try {
      const data = await platformOwnerApi.updateAdministrator(admin.user_id, changes);
      if (!data?.success) {
        throw new Error(data?.message || "Could not update administrator.");
      }
      showToast(data.message || "Administrator updated.", { type: "success" });
      await loadAdministrators();
    } catch (requestError) {
      showToast(requestError.message || "Could not update administrator.", {
        type: "error",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRevoke = async (admin) => {
    const confirmed = window.confirm(
      `Revoke platform administrator access for ${admin.email}?`,
    );
    if (!confirmed) return;

    setUpdatingId(admin.user_id);
    try {
      const data = await platformOwnerApi.revokeAdministrator(admin.user_id);
      if (!data?.success) {
        throw new Error(data?.message || "Could not revoke administrator access.");
      }
      showToast(data.message || "Administrator access revoked.", { type: "success" });
      await loadAdministrators();
    } catch (requestError) {
      showToast(requestError.message || "Could not revoke administrator access.", {
        type: "error",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  if (!access.is_owner) return <Navigate to="/platform-owner" replace />;

  return (
    <div className="platform-owner-page">
      <header className="platform-owner-page-header">
        <div>
          <span className="platform-owner-eyebrow">PLATFORM CONTROL</span>
          <h1>Administration</h1>
          <p className="platform-owner-page-subtitle">
            Manage platform administrator accounts and their responsibilities.
          </p>
        </div>
        <button
          type="button"
          className="platform-owner-button secondary"
          onClick={() => {
            setLoading(true);
            loadAdministrators().finally(() => setLoading(false));
          }}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </header>

      {error && (
        <div className="platform-owner-notice error" role="alert">
          {error}
        </div>
      )}

      <section className="platform-owner-toolbar" aria-label="Administrator summary">
        <div>
          <span className="platform-owner-finance-muted">Administrator accounts</span>
          <h2>{administrators.length}</h2>
        </div>
        <div>
          <span className="platform-owner-finance-muted">Active accounts</span>
          <h2>{activeCount}</h2>
        </div>
        <div>
          <span className="platform-owner-finance-muted">Available roles</span>
          <h2>{roles.length}</h2>
        </div>
      </section>

      <section className="platform-owner-card">
        <div className="platform-owner-page-heading">
          <div>
            <h2><UserPlus size={19} /> Grant administrator access</h2>
            <p>Enter the email of an existing active PesaPilot user.</p>
          </div>
        </div>
        <form className="platform-owner-form" onSubmit={handleGrant}>
          <div className="platform-owner-form-grid">
            <label>
              User email
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                autoComplete="off"
                required
              />
            </label>
            <label>
              Administrator role
              <select value={role} onChange={(event) => setRole(event.target.value)}>
                {roles.map((item) => (
                  <option key={item} value={item}>
                    {roleDetails[item]?.label || item}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="platform-owner-form-hint">
            The user must already have an active account. Grant only the access
            required for their responsibilities.
          </p>
          <div className="platform-owner-modal-actions">
            <button
              type="submit"
              className="platform-owner-button primary"
              disabled={saving || !email.trim()}
            >
              <UserPlus size={16} />
              {saving ? "Granting access..." : "Grant access"}
            </button>
          </div>
        </form>
      </section>

      <section className="platform-owner-card">
        <div className="platform-owner-page-heading">
          <div>
            <h2><ShieldCheck size={19} /> Administrator accounts</h2>
            <p>Change role, suspend access or revoke an administrator account.</p>
          </div>
        </div>
        <div className="platform-owner-table-wrap">
          <table className="platform-owner-table">
            <thead>
              <tr>
                <th>Administrator</th>
                <th>Role</th>
                <th>Status</th>
                <th>Added</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5">Loading administrator accounts...</td></tr>
              ) : administrators.length === 0 ? (
                <tr><td colSpan="5">No administrator accounts found.</td></tr>
              ) : administrators.map((admin) => {
                const isSelf = admin.user_id === user?.id;
                const isBusy = updatingId === admin.user_id;
                return (
                  <tr key={admin.user_id}>
                    <td>
                      <strong>{admin.email}</strong>
                      {isSelf && <div className="platform-owner-finance-muted small">Your account</div>}
                    </td>
                    <td>
                      <select
                        aria-label={`Role for ${admin.email}`}
                        value={admin.role}
                        disabled={isSelf || isBusy}
                        onChange={(event) => handleUpdate(admin, { role: event.target.value })}
                      >
                        {roles.map((item) => (
                          <option key={item} value={item}>
                            {roleDetails[item]?.label || item}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <span className={`platform-owner-status ${admin.is_active ? "is-active" : "is-inactive"}`}>
                        {admin.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>{formatDate(admin.created_at)}</td>
                    <td>
                      <div className="platform-owner-table-actions">
                        <button
                          type="button"
                          className="platform-owner-button secondary small"
                          disabled={isSelf || isBusy}
                          onClick={() => handleUpdate(admin, { is_active: !admin.is_active })}
                        >
                          {admin.is_active ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          type="button"
                          className="platform-owner-button secondary small"
                          disabled={isSelf || isBusy}
                          onClick={() => handleRevoke(admin)}
                          aria-label={`Revoke access for ${admin.email}`}
                        >
                          <UserX size={15} />
                          Revoke
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="platform-owner-form-hint">
          Your own administrator account cannot be changed or revoked from this screen.
          The server also protects the last active platform owner.
        </p>
      </section>

      <section className="platform-owner-card">
        <div className="platform-owner-page-heading">
          <div>
            <h2>Roles and permissions</h2>
            <p>Access levels reflect the permissions enforced by the platform API.</p>
          </div>
        </div>
        <div className="platform-owner-role-grid">
          {roleOrder.map((item) => (
            <article className="platform-owner-role-card" key={item}>
              <h3>{roleDetails[item].label}</h3>
              <p>{roleDetails[item].description}</p>
            </article>
          ))}
        </div>
        <div className="platform-owner-table-wrap">
          <table className="platform-owner-table">
            <thead>
              <tr>
                <th>Area</th>
                {roleOrder.map((item) => (
                  <th key={item}>{roleDetails[item].label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {permissionRows.map(([label, viewPermission, managePermission]) => (
                <tr key={label}>
                  <td><strong>{label}</strong></td>
                  {roleOrder.map((item) => (
                    <td key={item}>
                      {accessLevel(item, viewPermission, managePermission)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td><strong>Administrator management</strong></td>
                {roleOrder.map((item) => (
                  <td key={item}>{item === "owner" ? "Full" : "—"}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="platform-owner-form-hint">
          High-risk actions such as financial reversals and sensitive platform
          settings remain owner-only. Security settings and administration
          history screens are not yet available here.
        </p>
      </section>
    </div>
  );
}
