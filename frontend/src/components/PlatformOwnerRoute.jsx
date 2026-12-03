import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { apiRequest } from "../api/client";

export default function PlatformOwnerRoute() {
  const { loading, isAuthenticated } = useAuth();
  const [checking, setChecking] = useState(true);
  const [allowed, setAllowed] = useState(false);
  const [access, setAccess] = useState(null);

  useEffect(() => {
    let active = true;

    if (loading || !isAuthenticated) {
      return;
    }


    apiRequest("/platform/admin/access")
      .then((data) => {
        if (active) {
          const validAccess =
            data.success === true &&
            typeof data.role === "string" &&
            Array.isArray(data.permissions);

          setAccess(validAccess ? data : null);
          setAllowed(validAccess);
        }
      })
      .catch(() => {
        if (active) {
          setAllowed(false);
          setAccess(null);
        }
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [loading, isAuthenticated]);

  if (loading) {
    return <div className="auth-loading-skeleton">Verifying platform administrator access...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (checking) {
    return <div className="auth-loading-skeleton">Verifying platform administrator access...</div>;
  }

  if (!allowed) {
    return <Navigate to="/" replace />;
  }

  return <Outlet context={access} />;
}
