import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/app/hooks";
import { registerOwnerAction } from "@/features/auth/authActions";
import { createOrderAction, verifySignatureAction } from "@/features/payments/paymentActions";
import { Check, Loader, Lock, Mail, Smartphone, Globe, Eye, EyeOff } from "lucide-react";
import type { PlanType } from "@/utils/constants";
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: any;
  }
}
const loadRazorpayScript = (): Promise<boolean> => new Promise(resolve => {
  if (document.getElementById("razorpay-script")) {
    resolve(true);
    return;
  }
  const script = document.createElement("script");
  script.id = "razorpay-script";
  script.src = "https://checkout.razorpay.com/v1/checkout.js";
  script.onload = () => resolve(true);
  script.onerror = () => resolve(false);
  document.body.appendChild(script);
});
export const OwnerOnboarding: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Step 1 State
  const [country, setCountry] = useState("India - Billed in INR");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Step 2 State
  const [gymName, setGymName] = useState("");
  const [emailOtp, setEmailOtp] = useState("");
  const [whatsappOtp, setWhatsappOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError(null);
    setStep(2);
  };
  const handleSendOtp = () => {
    if (!gymName) {
      setError("Please enter Gym Name first.");
      return;
    }
    setError(null);
    setLoading(true);
    // Mock OTP API call
    setTimeout(() => {
      setOtpSent(true);
      setLoading(false);
    }, 1000);
  };
  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gymName || !emailOtp || !whatsappOtp) {
      setError("Please fill in all fields including OTPs.");
      return;
    }
    setError(null);
    setStep(3);
  };
  const handleStartTrial = async (plan: PlanType, price: number) => {
    setLoading(true);
    setError(null);

    // 1. Create order
    const orderResult = await dispatch(createOrderAction({
      email,
      plan
    }));
    if (!createOrderAction.fulfilled.match(orderResult)) {
      setError(orderResult.payload as string || "Failed to initialize payment. Please try again.");
      setLoading(false);
      return;
    }
    const orderId = orderResult.payload?.order?.orderId;
    const currency = orderResult.payload?.order?.currency ?? "INR";
    const isMock = orderResult.payload?.isMock === true;
    const verifyAndProceed = async (rzpOrderId: string, rzpPaymentId?: string, rzpSignature?: string) => {
      const verifyResult = await dispatch(verifySignatureAction({
        razorpayOrderId: rzpOrderId,
        razorpayPaymentId: rzpPaymentId ?? "",
        razorpaySignature: rzpSignature ?? ""
      }));
      if (verifySignatureAction.fulfilled.match(verifyResult)) {
        const token = verifyResult.payload?.paymentToken as string;

        // Now register the owner!
        const regResult = await dispatch(registerOwnerAction({
          fullName,
          email,
          mobileNo: phone,
          password,
          gymName,
          plan,
          paymentToken: token,
          dateOfBirth: "2000-01-01"
        }));
        if (registerOwnerAction.fulfilled.match(regResult)) {
          // Save dashUser for ProtectedRoute
          const regPayload = regResult.payload as any;
          const dashUser = {
            ownerName: fullName || "Owner",
            email,
            role: "admin",
            canAddMember: true,
            _id: regPayload?._id || regPayload?.user?._id,
            gymId: regPayload?.gymId || regPayload?.user?.gymId
          };
          localStorage.setItem("dashUser", JSON.stringify(dashUser));
          navigate("/dashboard/overview", {
            replace: true
          });
        } else {
          setError("Failed to register account after payment. Please contact support.");
          setLoading(false);
        }
      } else {
        setError("Payment verification failed.");
        setLoading(false);
      }
    };
    if (isMock) {
      await verifyAndProceed(orderId);
      return;
    }
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      setError("Razorpay SDK failed to load. Check your internet connection.");
      setLoading(false);
      return;
    }
    const rzpOptions = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID ?? "",
      amount: price * 100,
      currency,
      name: "GymInvite Gym",
      description: `${plan} Plan Membership`,
      order_id: orderId,
      prefill: {
        email,
        name: fullName,
        contact: phone
      },
      theme: {
        color: "#6366f1"
      },
      handler: async (response: any) => {
        await verifyAndProceed(response.razorpay_order_id, response.razorpay_payment_id, response.razorpay_signature);
      },
      modal: {
        ondismiss: () => {
          setLoading(false);
        }
      }
    };
    const rzp = new window.Razorpay(rzpOptions);
    rzp.open();
  };
  const plans = [{
    name: "Starter",
    apiPlan: "starter" as PlanType,
    price: 1999,
    priceStr: "1,999",
    desc: "For small gyms just getting started."
  }, {
    name: "Plus",
    apiPlan: "plus" as PlanType,
    price: 2999,
    priceStr: "2,999",
    desc: "Perfect for growing fitness centers."
  }, {
    name: "Professional",
    apiPlan: "professional" as PlanType,
    price: 4999,
    priceStr: "4,999",
    desc: "Everything you need to scale rapidly."
  }, {
    name: "Enterprise",
    apiPlan: "enterprise" as PlanType,
    price: 9999,
    priceStr: "9,999",
    desc: "For large franchises and networks."
  }];
  return <div className="page-container min-h-screen flex flex-col [background:var(--bg-soft)]">
    {/* Header / Brand */}
    <div className="py-5 px-10 flex items-center justify-between [background:white] [border-bottom:1px_solid_var(--border)]">
      <div onClick={() => navigate("/")} className="flex items-center gap-3 cursor-pointer">
        <img src="/gym_logo.png" alt="GymInvite" className="h-[40px] w-auto max-w-[70px] object-contain" />
        <span className="text-[1.25rem] font-bold">GymInvite</span>
      </div>
    </div>

    <div className="flex-1 flex flex-col items-center py-10 px-5">

      {/* Step Indicator */}
      <div className="flex items-center mb-10 w-full max-w-[600px] justify-center">
        <StepBadge num={1} label="Account" active={step >= 1} current={step === 1} />

        <div className="flex-1 h-[2px] [background:var(--border-color)] my-0 mx-5 relative rounded-xs">
          <div style={{
            width: step >= 2 ? "100%" : "0%"
          }} className="absolute top-0 left-0 h-full [background:var(--primary)] rounded-xs [transition:width_0.5s_ease]"></div>
        </div>

        <StepBadge num={2} label="Your Gym" active={step >= 2} current={step === 2} />

        <div className="flex-1 h-[2px] [background:var(--border-color)] my-0 mx-5 relative rounded-xs">
          <div style={{
            width: step >= 3 ? "100%" : "0%"
          }} className="absolute top-0 left-0 h-full [background:var(--primary)] rounded-xs [transition:width_0.5s_ease]"></div>
        </div>

        <StepBadge num={3} label="Plan" active={step >= 3} current={step === 3} />
      </div>

      {/* Form Card */}
      <div className="gym-card w-full p-10 [background:white]" style={{
        maxWidth: step === 3 ? 900 : 480
      }}>

        {error && <div className="[background:color-mix(in_srgb,#ef4444_14%,transparent)] [border:1px_solid_#fca5a5] rounded-lg p-3 mb-6 text-[#dc2626] text-[0.9rem]">
          {error}
        </div>}

        {step === 1 && <form onSubmit={handleStep1Submit} className="flex flex-col gap-5">
          <div className="text-center mb-3">
            <h2 className="text-[1.75rem] font-bold text-[color:var(--text-primary)]">Create your account</h2>
            <p className="text-[color:var(--text-secondary)] mt-2">Join GymInvite today and manage your gym seamlessly</p>
          </div>

          <div>
            <label className="form-label">Where is your business based?</label>
            <div className="relative">
              <Globe size={18} className="absolute left-3.5 top-3 text-[color:var(--text-muted)]" />
              <select value={country} onChange={e => setCountry(e.target.value)} className="form-input pl-10.5 [appearance:none]">
                <option value="India - Billed in INR">IN India — Billed in ₹ INR</option>
                <option value="US - Billed in USD">US United States — Billed in $ USD</option>
                <option value="UK - Billed in GBP">UK United Kingdom — Billed in £ GBP</option>
              </select>
            </div>
          </div>

          <div>
            <label className="form-label">Full Name</label>
            <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} className="form-input" placeholder="John Doe" required />
          </div>

          <div>
            <label className="form-label">Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3.5 top-3 text-[color:var(--text-muted)]" />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="form-input pl-10.5" placeholder="you@example.com" required />
            </div>
          </div>

          <div>
            <label className="form-label">Phone</label>
            <div className="flex gap-2.5">
              <select className="form-input w-[100px]" defaultValue="+91">
                <option value="+91">IN +91</option>
                <option value="+1">US +1</option>
              </select>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="form-input flex-1" placeholder="9876543210" required />
            </div>
            <p className="text-[0.75rem] text-[color:var(--text-muted)] mt-1.5">We'll verify this with a one-time code.</p>
          </div>

          <div>
            <label className="form-label">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-3 text-[color:var(--text-muted)]" />
              <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} className="form-input pl-10.5 pr-10.5" placeholder="Create a strong password" required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-3 [background:none] [border:none] cursor-pointer text-[color:var(--text-muted)] p-0">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn-blue w-full justify-center p-3.5 mt-2">
            Continue →
          </button>

          <p className="text-center text-[0.8rem] text-[color:var(--text-muted)] mt-3">
            By continuing, you agree to our <a href="#" className="text-[color:var(--primary)]">Terms of Service</a> and <a href="#" className="text-[color:var(--primary)]">Privacy Policy</a>
          </p>
          <p className="text-center text-[0.9rem] text-[color:var(--text-secondary)] mt-2">
            Already have an account? <span onClick={() => navigate("/login")} className="text-[color:var(--primary)] cursor-pointer font-semibold">Sign in</span>
          </p>
        </form>}

        {step === 2 && <form onSubmit={handleStep2Submit} className="flex flex-col gap-6">
          <div className="text-center mb-3">
            <h2 className="text-[1.75rem] font-bold text-[color:var(--text-primary)]">Your Gym Details</h2>
            <p className="text-[color:var(--text-secondary)] mt-2">Let's set up your workspace and verify your details.</p>
          </div>

          <div>
            <label className="form-label">Gym Name</label>
            <input type="text" value={gymName} onChange={e => setGymName(e.target.value)} className="form-input" placeholder="e.g. FitPro Studio" required />
          </div>

          {!otpSent ? <div className="text-center py-5 px-0">
            <button type="button" className="btn-blue-outline w-full justify-center" onClick={handleSendOtp} disabled={loading}>
              {loading ? <Loader size={18} className="[animation:spin_1s_linear_infinite]" /> : "Send Verification OTPs"}
            </button>
          </div> : <>
            <div className="[background:var(--bg-soft)] p-5 rounded-xl [border:1px_solid_var(--border)]">
              <h4 className="text-[0.95rem] font-semibold mb-4">Verify Email & WhatsApp</h4>

              <div className="mb-4">
                <label className="form-label flex items-center gap-1.5">
                  <Mail size={14} /> Email OTP
                </label>
                <input type="text" value={emailOtp} onChange={e => setEmailOtp(e.target.value)} className="form-input" placeholder="Enter 6-digit code sent to email" maxLength={6} required />
              </div>

              <div>
                <label className="form-label flex items-center gap-1.5">
                  <Smartphone size={14} /> WhatsApp OTP
                </label>
                <input type="text" value={whatsappOtp} onChange={e => setWhatsappOtp(e.target.value)} className="form-input" placeholder="Enter 6-digit code sent to WhatsApp" maxLength={6} required />
              </div>
            </div>

            <button type="submit" className="btn-blue w-full justify-center p-3.5">
              Verify & Continue →
            </button>
          </>}

          <button type="button" className="gc-btn-ghost w-full justify-center -mt-2.5" onClick={() => setStep(1)}>
            ← Back
          </button>
        </form>}

        {step === 3 && <div>
          <div className="text-center mb-8">
            <h2 className="text-[1.75rem] font-bold text-[color:var(--text-primary)]">Select Your Plan</h2>
            <p className="text-[color:var(--text-secondary)] mt-2">Choose a plan to continue. You can upgrade or downgrade later.</p>
          </div>

          <div className="grid [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))] gap-6">
            {plans.map(p => <div key={p.name} className="[border:1px_solid_var(--border)] rounded-2xl p-6 flex flex-col [background:var(--bg-soft)]">
              <h3 className="text-[1.25rem] font-bold mb-2">{p.name}</h3>
              <p className="text-[0.85rem] text-[color:var(--text-secondary)] min-h-[40px]">{p.desc}</p>
              <div className="my-5 mx-0">
                <span className="text-[2rem] font-extrabold">₹{p.priceStr}</span>
                <span className="text-[color:var(--text-secondary)]">/mo</span>
              </div>
              <ul className="[list-style:none] p-0 mt-0 mr-0 mb-6 ml-0 gap-3 flex flex-col flex-1">
                <li className="flex items-center gap-2 text-[0.85rem]"><Check size={16} color="var(--primary)" /> No setup fees</li>
                <li className="flex items-center gap-2 text-[0.85rem]"><Check size={16} color="var(--primary)" /> Full Access</li>
              </ul>
              <button className="btn-blue w-full justify-center mt-auto" onClick={() => handleStartTrial(p.apiPlan, p.price)} disabled={loading}>
                {loading ? <Loader size={16} className="[animation:spin_1s_linear_infinite]" /> : "Pay Now"}
              </button>
            </div>)}
          </div>

          <div className="text-center mt-6">
            <button type="button" className="gc-btn-ghost" onClick={() => setStep(2)} disabled={loading}>
              ← Back to Gym Details
            </button>
          </div>
        </div>}

      </div>
    </div>
  </div>;
};

// Helper for step indicator
const StepBadge = ({
  num,
  label,
  active,
  current
}: {
  num: number;
  label: string;
  active: boolean;
  current: boolean;
}) => <div className="flex items-center gap-2">
    <div style={{
      background: active ? "var(--primary)" : "var(--bg-subtle)",
      color: active ? "white" : "var(--text-muted)",
      boxShadow: current ? "0 0 0 6px rgba(99,102,241,0.15)" : "none"
    }} className="w-[32px] h-[32px] rounded-[50%] flex items-center justify-center font-semibold text-[0.9rem] [transition:all_0.3s_ease]">
      {active && !current ? <Check size={16} /> : num}
    </div>
    <span style={{
      fontWeight: current ? 700 : 500,
      color: active ? "var(--text-primary)" : "var(--text-muted)"
    }} className="text-[0.9rem]">
      {label}
    </span>
  </div>;
export default OwnerOnboarding;