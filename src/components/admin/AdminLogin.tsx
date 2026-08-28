"use client";

import { Eye, EyeOff, LockKeyhole, Mail, TriangleAlert } from "lucide-react";
import Image from "next/image";
import { useState, type FormEvent } from "react";

import { login, type AdminProfile } from "@/api/admin/auth";
import { apiErrorMessage } from "@/api/api";

const inputClass =
  "w-full rounded-sm border border-[#dedbd4] bg-white px-3.5 py-3 text-sm text-[#1f1d1a] outline-none transition placeholder:text-[#a8a39a] focus:border-[#b98c65] focus:ring-2 focus:ring-[#b98c65]/10";
const labelClass =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#77736c]";

export default function AdminLogin({
  onSignedIn,
  apiError,
}: {
  onSignedIn: (profile: AdminProfile) => void;
  apiError?: string | null;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      onSignedIn(await login(email, password));
    } catch (cause) {
      setError(apiErrorMessage(cause, "Could not sign in. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  const message = error ?? apiError;

  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Image
            src="/logo-without_text.png"
            alt="Make That Divine"
            width={997}
            height={1390}
            priority
            className="h-14 w-auto"
          />
          <span className="mt-3 flex flex-col items-center justify-center leading-none">
            <span className="font-sans text-[15px] font-bold tracking-[0.25em] text-[#1f1d1a]">
              MAKE
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="h-px w-3 bg-[#b98c65]" />
              <span className="font-sans text-[7px] font-bold uppercase tracking-[0.2em] text-[#1f1d1a]">
                THAT
              </span>
              <span aria-hidden className="h-px w-3 bg-[#b98c65]" />
            </span>
            <span className="-mt-1.5 font-script text-2xl text-[#1f1d1a]">Divine</span>
          </span>
        </div>

        <form
          onSubmit={submit}
          className="border border-[#e4dfd7] bg-white p-6 shadow-sm sm:p-8"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9b6c47]">
            Workspace access
          </p>
          <h1 className="mt-2 font-serif text-2xl text-[#211e1a]">Sign in</h1>
          <p className="mt-1.5 text-sm text-[#77736c]">
            Manage the content behind the Make That Divine website.
          </p>

          {message && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 border border-[#e5c9c5] bg-[#fff8f7] px-3.5 py-3 text-sm text-[#a84d42]"
            >
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{message}</span>
            </div>
          )}

          <div className="mt-6 space-y-5">
            <label className="block">
              <span className={labelClass}>Email address</span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#9b958b]" />
                <input
                  type="email"
                  name="email"
                  autoComplete="username"
                  required
                  className={`${inputClass} pl-10`}
                  placeholder="you@makethatdivine.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </label>

            <label className="block">
              <span className={labelClass}>Password</span>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#9b958b]" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  required
                  className={`${inputClass} pl-10 pr-10`}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-2 rounded-sm p-1.5 text-[#89847b] hover:bg-[#f1eee8] hover:text-[#211e1a]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#1f1d1a] px-3.5 py-3 text-xs font-semibold tracking-wide text-white transition hover:bg-[#3c3731] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting && (
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            )}
            {isSubmitting ? "Signing in" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
