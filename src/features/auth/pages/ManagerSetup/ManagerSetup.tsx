import React, { useState, useEffect } from "react";
import { Loader, Lock } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { managerSetupApi } from "@/features/auth/authApi";
import { useAppDispatch } from "@/app/hooks";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import { showSnackbar } from "@/components/GlobalSnackbar/snackbarSlice";

// ─────────────────────────────────────────────────────────────────────────────
// ManagerSetup / TrainerSetup Page
// ─────────────────────────────────────────────────────────────────────────────
interface Props {
  role?: "Manager" | "Trainer";
}
export const ManagerSetup: React.FC<Props> = ({
  role = "Manager"
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const {
    branding
  } = useSelector((state: RootState) => state.whiteLabel);
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  useEffect(() => {
    const t = searchParams.get("token");
    if (t) {
      setToken(t);
    } else {
      setErrorMsg("Invalid or missing invitation token.");
    }
  }, [searchParams]);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      dispatch(showSnackbar({
        message: "Please fill all fields",
        type: "error"
      }));
      return;
    }
    if (password !== confirmPassword) {
      dispatch(showSnackbar({
        message: "Passwords do not match",
        type: "error"
      }));
      return;
    }
    setLoading(true);
    try {
      const response = await managerSetupApi({
        token,
        password,
        confirmPassword
      });
      dispatch(showSnackbar({
        message: response.data.message || "Setup successful! Please login with your credentials.",
        type: "success"
      }));

      // Navigate to login so they can log in with their new credentials,
      // without forcefully logging out the current session (if owner is testing).
      navigate("/login", {
        replace: true
      });
    } catch (error: any) {
      const message = error?.response?.data?.message || "Setup failed. Please try again.";
      dispatch(showSnackbar({
        message,
        type: "error"
      }));
    } finally {
      setLoading(false);
    }
  };
  if (errorMsg) {
    return <div className="page-container min-h-screen flex items-center justify-center [background:var(--bg-secondary)]">
        <div className="gym-card max-w-[420px] w-full p-10 text-center">
          <h2 className="page-title text-[color:var(--danger)]">Error</h2>
          <p className="page-subtitle">{errorMsg}</p>
        </div>
      </div>;
  }
  return <div className="page-container min-h-screen flex items-center justify-center [background:var(--bg-secondary)]">
      <div className="gym-card max-w-[420px] w-full p-10 text-center">
        <div className="flex justify-center text-center mb-2">
          <div className="brand-icon-wrapper w-auto h-auto [background:none] [box-shadow:none] inline-flex flex-col items-center gap-1.5">
            {branding.logoUrl ? <img src={branding.logoUrl} alt={branding.gymName} className="w-[120px] h-auto max-h-[75px] object-contain" /> : <img src="/gym_logo.png" alt="GymInvite Logo" className="w-[120px] h-auto max-h-[75px] object-contain" />}
            {!branding.logoUrl && <span className="font-extrabold text-[1.25rem] tracking-[-0.02em] text-[color:var(--primary)]">GymInvite</span>}
          </div>
        </div>
        
        <h2 className="page-title text-[1.75rem] mb-2">{role} Setup</h2>
        <p className="page-subtitle mb-8">Set your password to activate your {branding.gymName} account</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="text-left">
            <label className="form-label">Create Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-3 text-[color:var(--text-muted)]" />
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="form-input pl-10.5" placeholder="••••••••" required minLength={8} />
            </div>
          </div>

          <div className="text-left">
            <label className="form-label">Confirm Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-3 text-[color:var(--text-muted)]" />
              <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="form-input pl-10.5" placeholder="••••••••" required minLength={8} />
            </div>
          </div>

          <button type="submit" className="btn-blue w-full justify-center p-3 mt-2" disabled={loading}>
            {loading ? <Loader size={18} className="[animation:spin_1s_linear_infinite]" /> : "Activate Account"}
          </button>
        </form>
      </div>
    </div>;
};
export default ManagerSetup;