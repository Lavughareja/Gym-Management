import React, { useState} from "react";
import { ArrowLeft, Loader, Mail, Lock, Eye, EyeOff, X, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/app/hooks";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import { loginAction } from "@/features/auth/authActions";
import { forgotPasswordApi } from "@/features/auth/authApi";
import { resolveWhiteLabelByCode } from "@/features/branding/whiteLabelApi";
import { setGymBranding, resetBranding } from "@/features/branding/whiteLabelSlice";
import { requestNotificationPermission } from "@/services/firebase";

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Login Page
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const {
    branding
  } = useSelector((state: RootState) => state.whiteLabel);
  const [step, setStep] = useState<1 | 2>(branding?.gymId ? 2 : 1);
  const [gymCode, setGymCode] = useState("");
  const [codeLoading, setCodeLoading] = useState(false);
  const [codeError, setCodeError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Forgot Password modal state
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [forgotError, setForgotError] = useState("");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    const action = await dispatch(loginAction({
      email,
      password
    }));
    setLoading(false);
    if (loginAction.fulfilled.match(action)) {
      const payload = action.payload as any;
      const role: string = payload?.role || "";

      // Save to localStorage for ProtectedRoute
      const dashUser = {
        ownerName: payload?.fullName || "User",
        email: payload?.email || email,
        role,
        paymentStatus: payload?.paymentStatus,
        planEndDate: payload?.planEndDate,
        canAddMember: payload?.canAddMember || false,
        _id: payload?._id,
        gymId: payload?.gymId
      };
      localStorage.setItem("dashUser", JSON.stringify(dashUser));

      // Navigate based on role
      if (role === "member") {
        navigate("/member/overview", {
          replace: true
        });
      } else {
        navigate("/dashboard/overview", {
          replace: true
        });
      }

      // Register device for push notifications (fire-and-forget, non-blocking)
      requestNotificationPermission().catch(() => {});
    }
  };
  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gymCode) return;
    setCodeLoading(true);
    setCodeError("");
    try {
      const res = await resolveWhiteLabelByCode(gymCode);
      dispatch(setGymBranding(res.data));
      setStep(2);
    } catch (err: any) {
      setCodeError(err?.response?.data?.message || "Invalid gym code. Please try again.");
    } finally {
      setCodeLoading(false);
    }
  };
  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotError("");
    setForgotLoading(true);
    try {
      await forgotPasswordApi(forgotEmail);
      setForgotSent(true);
    } catch (err: any) {
      setForgotError(err?.response?.data?.message || "Failed to send reset link. Please try again.");
    } finally {
      setForgotLoading(false);
    }
  };
  return <div className="page-container min-h-screen flex items-center justify-center [background:var(--bg-secondary)]">
      {/* Back Button */}
      <button onClick={() => navigate("/")} className="btn-blue-outline absolute top-6 left-6 py-2 px-4">
        <ArrowLeft size={16} /> Back to Home
      </button>

      <div className="gym-card max-w-[420px] w-full p-10 text-center">
        <div className="flex justify-center text-center mb-2">
          <div className="brand-icon-wrapper w-auto h-auto [background:none] [box-shadow:none] inline-flex flex-col items-center gap-1.5">
            {step === 2 && branding.logoUrl ? <img src={branding.logoUrl} alt={branding.gymName} className="w-[120px] h-auto max-h-[75px] object-contain" /> : <img src="/gym_logo.png" alt="GymInvite Logo" className="w-[120px] h-auto max-h-[75px] object-contain" />}
            {!(step === 2 && branding.logoUrl) && <span className="font-extrabold text-[1.25rem] tracking-[-0.02em] text-[color:var(--primary)]">GymInvite</span>}
          </div>
        </div>
        
        <h2 className="page-title text-[1.75rem] mb-2">
          {step === 1 ? "Enter Gym Code" : "Welcome Back"}
        </h2>
        <p className="page-subtitle" style={{
        marginBottom: step === 2 && branding.tagline ? 8 : 32
      }}>
          {step === 1 ? "Please enter your gym's code to continue" : `Sign in to your ${branding.gymName} account`}
        </p>
        {step === 2 && branding.tagline && <p className="page-subtitle mb-8 text-[0.85rem]">{branding.tagline}</p>}

        {step === 1 ? <form onSubmit={handleCodeSubmit} className="flex flex-col gap-5">
            <div className="text-left">
              <label className="form-label">Gym Code</label>
              <div className="relative">
                <input type="text" value={gymCode} onChange={e => setGymCode(e.target.value.toUpperCase())} className="form-input" placeholder="e.g. GYM123" required />
              </div>
              {codeError && <p className="text-[#dc2626] text-[0.85rem] mt-1">{codeError}</p>}
            </div>
            <button type="submit" className="btn-blue w-full justify-center p-3 mt-2" disabled={codeLoading}>
              {codeLoading ? <Loader size={18} className="[animation:spin_1s_linear_infinite]" /> : "Continue"}
            </button>
            <div className="mt-4 text-center">
              <button className="[background:none] [border:none] text-[color:var(--primary)] cursor-pointer font-semibold text-[14px]" 
                type="button" 
                onClick={() => setStep(2)}
              >
                Log in as Gym Owner
              </button>
            </div>
          </form> : <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="text-left">
              <label className="form-label">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-3 text-[color:var(--text-muted)]" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="form-input pl-10.5" placeholder="john@example.com" required />
              </div>
            </div>

            <div className="text-left">
              <label className="form-label">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-3 text-[color:var(--text-muted)]" />
                <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} className="form-input pl-10.5 pr-10.5" placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-3 [background:none] [border:none] cursor-pointer text-[color:var(--text-muted)] p-0">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <div className="text-right mt-2">
                <button type="button" onClick={() => {
              setShowForgot(true);
              setForgotSent(false);
              setForgotError("");
              setForgotEmail("");
            }} className="text-[0.8rem] text-[color:var(--primary)] [background:none] [border:none] cursor-pointer p-0">
                  Forgot Password?
                </button>
              </div>
            </div>

            <button type="submit" className="btn-blue w-full justify-center p-3 mt-2" disabled={loading}>
              {loading ? <Loader size={18} className="[animation:spin_1s_linear_infinite]" /> : "Sign In"}
            </button>
            
            <div className="text-center mt-2">
              <button type="button" onClick={() => {
            setStep(1);
            dispatch(resetBranding());
          }} className="text-[0.85rem] text-[color:var(--primary)] [background:none] [border:none] cursor-pointer">
                Change Gym Code
              </button>
            </div>
          </form>}
      </div>

      {/* Forgot Password Modal */}
      {showForgot && <div className="fixed inset-0 [background:rgba(0,0,0,0.5)] z-9999 flex items-center justify-center p-5">
          <div className="gym-card w-full max-w-[400px] p-8 relative">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-bold text-[1.1rem] m-0">Reset Password</h3>
              <button onClick={() => setShowForgot(false)} className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)] p-1 rounded-md">
                <X size={20} />
              </button>
            </div>

            {forgotSent ? <div className="text-center pt-2.5 pr-0 pb-4 pl-0">
                <CheckCircle size={48} className="text-[color:var(--primary)] mt-0 mr-auto mb-4 ml-auto block" />
                <p className="font-semibold mb-2">Reset link sent!</p>
                <p className="text-[color:var(--text-muted)] text-[0.9rem] mb-5">
                  Check your email <strong>{forgotEmail}</strong> for the password reset link. It expires in 1 hour.
                </p>
                <button className="btn-blue-outline w-full justify-center" onClick={() => setShowForgot(false)}>
                  Back to Login
                </button>
              </div> : <form onSubmit={handleForgotPassword}>
                <p className="text-[color:var(--text-muted)] text-[0.9rem] mb-5">
                  Enter your email address and we'll send you a link to reset your password.
                </p>
                {forgotError && <div className="[background:color-mix(in_srgb,#ef4444_14%,transparent)] [border:1px_solid_#fca5a5] rounded-lg py-2.5 px-3.5 mb-4 text-[#dc2626] text-[0.85rem]">
                    {forgotError}
                  </div>}
                <div className="mb-4">
                  <label className="form-label">Email Address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-3 text-[color:var(--text-muted)]" />
                    <input type="email" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} className="form-input pl-9" placeholder="john@example.com" required />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="button" className="btn-blue-outline flex-1 justify-center p-2.5" onClick={() => setShowForgot(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-blue flex-1 justify-center p-2.5 flex items-center gap-2" disabled={forgotLoading}>
                    {forgotLoading ? <><Loader size={16} className="[animation:spin_1s_linear_infinite]" /> Sending...</> : "Send Link"}
                  </button>
                </div>
              </form>}
          </div>
        </div>}
    </div>;
};
export default Login;

// Named export kept for backward compatibility with any lazy imports
export { Login };