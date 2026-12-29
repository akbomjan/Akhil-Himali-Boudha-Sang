"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, Info, LogIn, ShieldCheck } from "lucide-react";
import { Button, buttonStyles } from "@/components/admin/ui/button";
import { Field, inputClassName } from "@/components/admin/ui/form-controls";
import { cn } from "@/lib/admin/cn";
import { isValidEmail } from "@/lib/admin/format";

interface LoginNotice {
  tone: "info" | "error";
  message: string;
}

const PREVIEW_POINTS = [
  "Website content & media library",
  "Committee, programmes & impact records",
  "Contact enquiries & activity trail",
];

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState<LoginNotice | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setNotice({ tone: "error", message: "Enter a valid email address to continue." });
      return;
    }
    if (password.trim().length === 0) {
      setNotice({ tone: "error", message: "Enter your password to continue." });
      return;
    }
    setNotice({
      tone: "info",
      message:
        "Sign-in is not enabled in this preview. Authentication will be connected during the backend phase, so no credentials are checked here.",
    });
  }

  function handleForgotPassword() {
    setNotice({
      tone: "info",
      message:
        "Password reset will be available once secure authentication is connected. Until then, contact the portal administrator for access.",
    });
  }

  return (
    <div className="grid min-h-screen w-full flex-1 lg:grid-cols-[1.02fr_0.98fr]">
      <aside className="admin-login-visual admin-on-dark relative hidden flex-col justify-between overflow-hidden p-10 text-admin-surface lg:flex xl:p-14">
        <div className="flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-admin-plum-soft p-1.5 ring-1 ring-admin-surface/15">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/dharma-wheel-logo.png" alt="" className="h-full w-full object-contain" />
          </span>
          <span className="leading-none">
            <span className="block text-[15px] font-bold tracking-[0.1em]">ANHBA</span>
            <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-admin-gold">
              Administration Portal
            </span>
          </span>
        </div>

        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-admin-gold">
            All Nepal Himalayan Buddhist Association
          </p>
          <p className="mt-4 text-balance text-[38px] font-semibold leading-[1.12] tracking-tight text-admin-surface xl:text-[44px]">
            Stewarding the Association&rsquo;s work across Nepal.
          </p>
          <p className="mt-5 max-w-md text-pretty text-[15px] leading-7 text-admin-surface/75">
            The internal management portal for website content, committee records, programmes and public enquiries.
          </p>
          <ul className="mt-8 flex flex-col gap-3 text-sm text-admin-surface/85">
            {PREVIEW_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-admin-gold" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between gap-4 text-xs text-admin-surface/60">
          <span>admin.himalayanbuddhist.org</span>
          <span>Step 1 &middot; Interface preview</span>
        </div>
      </aside>

      <div className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-20">
        <div className="mx-auto w-full max-w-[420px]">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-admin-plum p-1.5 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/dharma-wheel-logo.png" alt="" className="h-full w-full object-contain" />
            </span>
            <span className="leading-none">
              <span className="block text-sm font-bold tracking-[0.08em] text-admin-ink">ANHBA</span>
              <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-admin-purple">
                Administration Portal
              </span>
            </span>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-admin-purple">
            All Nepal Himalayan Buddhist Association
          </p>
          <h1 className="mt-2 text-balance text-[26px] font-semibold leading-tight tracking-tight text-admin-ink sm:text-[30px]">
            Sign in to the Administration Portal
          </h1>
          <p className="mt-2 text-sm leading-6 text-admin-muted">
            Use your administrator account to manage the Association&rsquo;s website.
          </p>

          <form className="mt-7 flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
            <Field id="login-email" label="Email address" required>
              <input
                id="login-email"
                type="email"
                name="email"
                autoComplete="username"
                placeholder="name@himalayanbuddhist.org"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={notice?.tone === "error" && !isValidEmail(email)}
                className={cn(inputClassName, "h-11")}
              />
            </Field>

            <Field id="login-password" label="Password" required>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-invalid={notice?.tone === "error" && password.trim().length === 0}
                  className={cn(inputClassName, "h-11 pr-11")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-md text-admin-muted transition-colors hover:bg-admin-subtle hover:text-admin-ink"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" className="size-4" />
                  ) : (
                    <Eye aria-hidden="true" className="size-4" />
                  )}
                </button>
              </div>
            </Field>

            <div className="flex items-center justify-between gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-admin-ink">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                  className="size-4 accent-admin-purple"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-[13px] font-semibold text-admin-purple transition-colors hover:text-admin-purple-strong hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {notice ? (
              <div
                role={notice.tone === "error" ? "alert" : "status"}
                className={cn(
                  "flex items-start gap-2.5 rounded-lg border p-3 text-[13px] leading-5",
                  notice.tone === "error"
                    ? "border-admin-danger/30 bg-admin-danger-soft text-admin-danger"
                    : "border-admin-gold/40 bg-admin-gold/10 text-admin-ink",
                )}
              >
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <p>{notice.message}</p>
              </div>
            ) : null}

            <Button type="submit" className="h-11 w-full text-[15px]">
              <LogIn aria-hidden="true" className="size-[18px]" />
              Sign In
            </Button>
          </form>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-admin-line bg-admin-subtle/70 p-3.5">
            <ShieldCheck aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-admin-purple" />
            <p className="text-xs leading-5 text-admin-muted">
              <span className="font-semibold text-admin-ink">Authentication is not connected yet.</span> Secure sign-in,
              role-based access and multi-factor authentication will be enabled in the backend phase.
            </p>
          </div>

          <div className="mt-6 border-t border-admin-line pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-admin-muted">Interface preview</p>
            <Link
              href="/admin/dashboard"
              className={buttonStyles({ variant: "secondary", className: "mt-2.5 h-11 w-full justify-between px-4 text-sm" })}
            >
              Open the demo dashboard
              <ArrowRight aria-hidden="true" className="size-4 text-admin-purple" />
            </Link>
            <p className="mt-2 text-xs leading-5 text-admin-muted">
              Demonstration data only. No sign-in is required to review the Step 1 interface.
            </p>
          </div>

          <p className="mt-8 text-xs text-admin-muted">&copy; 2026 All Nepal Himalayan Buddhist Association</p>
        </div>
      </div>
    </div>
  );
}
