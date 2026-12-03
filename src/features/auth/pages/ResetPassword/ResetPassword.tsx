import React, { useState } from "react";
import { Lock, Eye, EyeOff, CheckCircle, Loader } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { resetPasswordApi } from "@/features/auth/authApi";

// ─────────────────────────────────────────────────────────────────────────────
// ResetPassword Page
// ─────────────────────────────────────────────────────────────────────────────
const ResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    try {
      await resetPasswordApi(token, newPassword, confirmPassword);
      setSuccess(true);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Something went wrong. The link may have expired.");
    } finally {
      setLoading(false);
    }
  };
  return <div className="min-h-screen flex items-center justify-center [background:var(--bg-secondary)]">
      <div className="gym-card max-w-[420px] w-full p-10 text-center">
        <div className="flex justify-center text-center mb-2">
          <div className="brand-icon-wrapper w-auto h-auto [background:none] [box-shadow:none] inline-flex flex-col items-center gap-1.5">
            <img src="/gym_logo.png" alt="GymInvite Logo" className="w-[120px] h-auto max-h-[75px] object-contain" />
            <span className="font-extrabold text-[1.25rem] tracking-[-0.02em] text-[color:var(--primary)]">GymInvite</span>
          </div>
        </div>

        {success ? <div>
            <CheckCircle size={48} className="text-[color:var(--primary)] mt-0 mr-auto mb-4 ml-auto block" />
            <h2 className="page-title text-[1.5rem] mb-2">Password Reset!</h2>
            <p className="page-subtitle mb-6">Your password has been changed successfully. You can now sign in with your new password.</p>
            <button className="btn-blue w-full justify-center p-3" onClick={() => navigate("/login")}>
              Back to Login
            </button>
          </div> : <>
            <h2 className="page-title text-[1.75rem] mb-2">Set New Password</h2>
            <p className="page-subtitle mb-8">Enter your new password below.</p>

            {error && <div className="[background:color-mix(in_srgb,#ef4444_14%,transparent)] [border:1px_solid_#fca5a5] rounded-[10px] py-3 px-4 mb-5 text-[#dc2626] text-[0.9rem] text-left">
                {error}
              </div>}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="text-left">
                <label className="form-label">New Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3.5 top-3 text-[color:var(--text-muted)]" />
                  <input type={showNew ? "text" : "password"} value={newPassword} onChange={e => setNewPassword(e.target.value)} className="form-input pl-10.5 pr-10.5" placeholder="••••••••" required />
                  <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3.5 top-3 [background:none] [border:none] cursor-pointer text-[color:var(--text-muted)] p-0">
                    {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="text-left">
                <label className="form-label">Confirm New Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3.5 top-3 text-[color:var(--text-muted)]" />
                  <input type={showConfirm ? "text" : "password"} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="form-input pl-10.5 pr-10.5" placeholder="••••••••" required />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3.5 top-3 [background:none] [border:none] cursor-pointer text-[color:var(--text-muted)] p-0">
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-blue w-full justify-center p-3 mt-2" disabled={loading}>
                {loading ? <Loader size={18} className="[animation:spin_1s_linear_infinite]" /> : "Reset Password"}
              </button>
            </form>
          </>}
      </div>
    </div>;
};
export default ResetPassword;

// Named export kept for backward compat
export { ResetPassword };