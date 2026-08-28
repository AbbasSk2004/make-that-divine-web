"use client";

import { useEffect, useState } from "react";

import { fetchCurrentAdmin, type AdminProfile } from "@/api/admin/auth";
import { apiErrorMessage, isUnauthorized } from "@/api/api";
import AdminDashboard from "./AdminDashboard";
import AdminLogin from "./AdminLogin";

type Status = "checking" | "signed-out" | "signed-in";

/**
 * Resolves the session before rendering the workspace.
 *
 * The session lives in an httpOnly cookie, so the only way to know whether it
 * is valid is to ask the API. A 401 means "show the sign-in form"; any other
 * failure (API down, CORS, network) is surfaced on that form rather than
 * silently looking like a wrong password.
 */
export default function AdminGate() {
  const [status, setStatus] = useState<Status>("checking");
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    fetchCurrentAdmin()
      .then((current) => {
        if (!active) return;
        setProfile(current);
        setStatus("signed-in");
      })
      .catch((cause: unknown) => {
        if (!active) return;
        if (!isUnauthorized(cause)) {
          setError(
            apiErrorMessage(cause, "Could not reach the content API. Is the backend running?"),
          );
        }
        setStatus("signed-out");
      });

    return () => {
      active = false;
    };
  }, []);

  if (status === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span
          role="status"
          aria-label="Checking your session"
          className="h-6 w-6 animate-spin rounded-full border-2 border-[#d7d3ca] border-t-[#b98c65]"
        />
      </div>
    );
  }

  if (status === "signed-out" || !profile) {
    return (
      <AdminLogin
        apiError={error}
        onSignedIn={(current) => {
          setProfile(current);
          setError(null);
          setStatus("signed-in");
        }}
      />
    );
  }

  return (
    <AdminDashboard
      profile={profile}
      onProfileChange={setProfile}
      onSignedOut={() => {
        setProfile(null);
        setStatus("signed-out");
      }}
    />
  );
}
