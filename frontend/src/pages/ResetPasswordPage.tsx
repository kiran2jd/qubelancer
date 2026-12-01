import React, { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { authApi } from "../api/auth";
import { Layers, Lock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export const ResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const tokenFromUrl = searchParams.get("token") || "";

  const [token, setToken] = useState(tokenFromUrl);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const errors: Record<string, string | null> = {
    token: !token.trim() ? "Reset token is required" : null,
    newPassword: !newPassword
      ? "New password is required"
      : newPassword.length < 8
      ? "Password must be at least 8 characters long"
      : !/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)
      ? "Password should contain at least 1 uppercase letter and 1 number"
      : null,
    confirmPassword: !confirmPassword
      ? "Please confirm your new password"
      : confirmPassword !== newPassword
      ? "Passwords do not match"
      : null,
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const hasErrors = Object.values(errors).some((err) => err !== null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ token: true, newPassword: true, confirmPassword: true });
    setError(null);

    if (hasErrors) {
      setError("Please fix the highlighted validation errors before updating your password.");
      return;
    }

    setIsSubmitting(true);
    try {
      await authApi.resetPassword(token.trim(), newPassword);
      setIsSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to reset password");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-md w-full space-y-8 bg-slate-900/90 border border-slate-800 p-8 rounded-2xl shadow-2xl backdrop-blur-md">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-indigo-400 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Qube<span className="text-indigo-400 font-semibold">Lancer</span>
            </span>
          </Link>
          <h2 className="text-2xl font-bold tracking-tight text-white">Set new password</h2>
          <p className="mt-2 text-sm text-slate-400">
            Create a secure password for your QubeLancer account.
          </p>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div>{error}</div>
          </div>
        )}

        {isSuccess ? (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-emerald-200">Password Reset Successful</p>
                <p className="mt-1 text-slate-300">
                  Your password has been securely updated. Redirecting you to login...
                </p>
              </div>
            </div>

            <div className="text-center">
              <Link
                to="/login"
                className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-indigo-600/30"
              >
                Go to Sign In
              </Link>
            </div>
          </div>
        ) : (
          <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
            {!tokenFromUrl && (
              <div>
                <label htmlFor="token" className="block text-sm font-medium text-slate-300 mb-1.5">
                  Reset Token <span className="text-rose-400">*</span>
                </label>
                <input
                  id="token"
                  name="token"
                  type="text"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  onBlur={() => handleBlur("token")}
                  placeholder="Paste the reset token"
                  className={`block w-full px-3 py-2.5 bg-slate-950/80 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition ${
                    touched.token && errors.token ? "border-rose-500" : "border-slate-700/80"
                  }`}
                />
                {touched.token && errors.token && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.token}
                  </p>
                )}
              </div>
            )}

            <div>
              <label htmlFor="new-password" className="block text-sm font-medium text-slate-300 mb-1.5">
                New Password <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  id="new-password"
                  name="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  onBlur={() => handleBlur("newPassword")}
                  placeholder="Min 8 chars, 1 uppercase, 1 number"
                  className={`block w-full pl-10 pr-3 py-2.5 bg-slate-950/80 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition ${
                    touched.newPassword && errors.newPassword
                      ? "border-rose-500"
                      : touched.newPassword && !errors.newPassword
                      ? "border-emerald-500/50"
                      : "border-slate-700/80"
                  }`}
                />
              </div>
              {touched.newPassword && errors.newPassword && (
                <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.newPassword}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="confirm-password" className="block text-sm font-medium text-slate-300 mb-1.5">
                Confirm New Password <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  id="confirm-password"
                  name="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onBlur={() => handleBlur("confirmPassword")}
                  placeholder="Re-enter password"
                  className={`block w-full pl-10 pr-3 py-2.5 bg-slate-950/80 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition ${
                    touched.confirmPassword && errors.confirmPassword
                      ? "border-rose-500"
                      : touched.confirmPassword && !errors.confirmPassword
                      ? "border-emerald-500/50"
                      : "border-slate-700/80"
                  }`}
                />
              </div>
              {touched.confirmPassword && errors.confirmPassword && (
                <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-lg shadow-indigo-600/30 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-150"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Updating password...
                </>
              ) : (
                "Update Password"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
