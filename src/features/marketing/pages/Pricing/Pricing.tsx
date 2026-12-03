import React, { useState } from "react";
import { Check, X, ShieldCheck, HelpCircle, Loader } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { createOrderAction, verifySignatureAction } from "@/features/payments/paymentActions";
import type { PlanType } from "@/utils/constants";
import type { PaymentVerifiedPayload } from "@/features/payments/types";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────
interface PlanFeature {
  text: string;
  included: boolean;
}
interface PricingPlan {
  name: string;
  apiPlan: PlanType;
  priceMonthly: number;
  priceYearly: number;
  desc: string;
  features: PlanFeature[];
  featured: boolean;
  ctaText: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Declare Razorpay on window (loaded via CDN script tag)
// ─────────────────────────────────────────────────────────────────────────────
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: any;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Load Razorpay SDK script once dynamically
// ─────────────────────────────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────────────────
// Pricing Page Component
// ─────────────────────────────────────────────────────────────────────────────
interface PricingProps {
  onPaymentVerified?: (payload: PaymentVerifiedPayload) => void;
}
export const Pricing: React.FC<PricingProps> = ({
  onPaymentVerified
}) => {
  const dispatch = useAppDispatch();
  const {
    loading: paymentLoading
  } = useAppSelector(state => state.payment);
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  // "plans"   → plan cards grid
  // "confirm" → confirm modal (collect email + call create-order → Razorpay)
  type FlowStep = "plans" | "confirm";
  const [step, setStep] = useState<FlowStep>("plans");
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [ownerEmail, setOwnerEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  // ─────────────────────────────────────────────────────────────────────────
  const plans: PricingPlan[] = [{
    name: "Basic Strength",
    apiPlan: "starter",
    priceMonthly: 29,
    priceYearly: 23,
    desc: "Perfect for self-starters who want premium gym floor access.",
    features: [{
      text: "Full access to gym floor & equipment",
      included: true
    }, {
      text: "Locker rooms & hot showers",
      included: true
    }, {
      text: "24/7 facility access",
      included: false
    }, {
      text: "All Group fitness classes",
      included: false
    }, {
      text: "Custom diet & workout plans",
      included: false
    }, {
      text: "Personal trainer sessions",
      included: false
    }],
    featured: false,
    ctaText: "Choose Basic Plan"
  }, {
    name: "Pro Athlete",
    apiPlan: "plus",
    priceMonthly: 59,
    priceYearly: 47,
    desc: "Our most popular plan. Access classes and extra benefits.",
    features: [{
      text: "Full access to gym floor & equipment",
      included: true
    }, {
      text: "Locker rooms & hot showers",
      included: true
    }, {
      text: "24/7 facility access",
      included: true
    }, {
      text: "All Group fitness classes",
      included: true
    }, {
      text: "Custom diet & workout plans",
      included: false
    }, {
      text: "Personal trainer sessions",
      included: false
    }],
    featured: true,
    ctaText: "Get Started with Pro"
  }, {
    name: "VIP Elite",
    apiPlan: "professional",
    priceMonthly: 99,
    priceYearly: 79,
    desc: "The ultimate fitness journey. Complete with dedicated coaches.",
    features: [{
      text: "Full access to gym floor & equipment",
      included: true
    }, {
      text: "Locker rooms & hot showers",
      included: true
    }, {
      text: "24/7 facility access",
      included: true
    }, {
      text: "All Group fitness classes",
      included: true
    }, {
      text: "Custom diet & workout plans",
      included: true
    }, {
      text: "5x Personal Trainer sessions / mo",
      included: true
    }],
    featured: false,
    ctaText: "Go VIP Elite"
  }];

  // ── Step 1: open confirm modal ────────────────────────────────────────────
  const handleChoosePlan = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setOwnerEmail("");
    setEmailError("");
    setStep("confirm");
  };

  // ── Step 2: Create order → open Razorpay → Verify signature ──────────────
  const handleConfirmAndPay = async () => {
    if (!selectedPlan) return;
    if (!ownerEmail.trim() || !/\S+@\S+\.\S+/.test(ownerEmail)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    // 2a. Create order on backend → POST /api/payment/create-order
    const orderResult = await dispatch(createOrderAction({
      email: ownerEmail,
      plan: selectedPlan.apiPlan
    }));
    if (!createOrderAction.fulfilled.match(orderResult)) {
      setEmailError(orderResult.payload as string || "Failed to initialize payment. Please try again.");
      return;
    }
    const orderId = orderResult.payload?.order?.orderId;
    const currency = orderResult.payload?.order?.currency ?? "INR";
    const isMock = orderResult.payload?.isMock === true;
    const price = billingPeriod === "monthly" ? selectedPlan.priceMonthly : selectedPlan.priceYearly;

    // Helper: call verify-signature — on success call onPaymentVerified and hand off to App
    const verifyAndProceed = async (rzpOrderId: string, rzpPaymentId?: string, rzpSignature?: string) => {
      const verifyResult = await dispatch(verifySignatureAction({
        razorpayOrderId: rzpOrderId,
        razorpayPaymentId: rzpPaymentId ?? "",
        razorpaySignature: rzpSignature ?? ""
      }));
      if (verifySignatureAction.fulfilled.match(verifyResult)) {
        const token = verifyResult.payload?.paymentToken as string;
        // Hand off to App.tsx
        if (onPaymentVerified && selectedPlan) {
          onPaymentVerified({
            plan: selectedPlan.apiPlan,
            email: ownerEmail,
            paymentToken: token
          });
        }
      }
    };

    // MOCK mode: skip Razorpay SDK entirely, verify directly
    if (isMock) {
      await verifyAndProceed(orderId);
      return;
    }

    // LIVE mode: load Razorpay SDK only now (lazy, only when needed)
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      alert("Razorpay SDK failed to load. Check your internet connection.");
      return;
    }

    // 2c. Open Razorpay checkout
    const rzpOptions = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID ?? "",
      // set in .env
      amount: price * 100,
      // Razorpay expects paise
      currency,
      name: "GymInvite Gym",
      description: `${selectedPlan.name} Membership`,
      order_id: orderId,
      prefill: {
        email: ownerEmail
      },
      theme: {
        color: "#6366f1"
      },
      handler: async (response: {
        razorpay_order_id: string;
        razorpay_payment_id: string;
        razorpay_signature: string;
      }) => {
        await verifyAndProceed(response.razorpay_order_id, response.razorpay_payment_id, response.razorpay_signature);
      },
      modal: {
        ondismiss: () => {
          // User closed the Razorpay modal — stay on confirm step
        }
      }
    };
    const rzp = new window.Razorpay(rzpOptions);
    rzp.open();
  };

  // ─────────────────────────────────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────────────────────────────────

  // Steps 1 & 2 — Plan grid + Confirm modal
  return <div className="page-container">
      {/* ── Confirm Modal Overlay (step === "confirm") ──────────────────── */}
      {step === "confirm" && selectedPlan && <div style={overlayStyle}>
          <div className="gym-card max-w-[460px] w-full py-9 px-8 text-center relative">
            {/* Close */}
            <button onClick={() => setStep("plans")} style={closeBtnStyle} aria-label="Close">✕</button>

            <div className="brand-icon-wrapper w-[52px] h-[52px] mt-0 mr-auto mb-4 ml-auto rounded-[50%]">
              <ShieldCheck size={26} />
            </div>

            <h3 className="text-[1.3rem] font-bold mb-2">Confirm & Pay</h3>
            <p className="text-[0.875rem] text-[color:var(--text-secondary)] mb-5.5 leading-[1.6]">
              You're subscribing to&nbsp;
              <strong className="text-[color:var(--text-primary)]">{selectedPlan.name}</strong>
              &nbsp;at&nbsp;
              <strong className="text-[color:var(--primary)]">
                ${billingPeriod === "monthly" ? selectedPlan.priceMonthly : selectedPlan.priceYearly}
                {billingPeriod === "monthly" ? "/mo" : "/mo (billed yearly)"}
              </strong>.
            </p>

            {/* Email input */}
            <div className="text-left mb-4.5">
              <label className="block text-[0.78rem] font-semibold text-[color:var(--text-secondary)] mb-1.5 uppercase tracking-[0.04em]">
                Your Email (for account creation)
              </label>
              <input type="email" value={ownerEmail} onChange={e => {
            setOwnerEmail(e.target.value);
            setEmailError("");
          }} placeholder="owner@example.com" style={{
            border: emailError ? "1.5px solid #ef4444" : "1.5px solid var(--border)"
          }} className="w-full py-2.75 px-3.5 rounded-lg [background:var(--bg-card)] text-[color:var(--text-primary)] text-[0.9rem] [outline:none] box-border" />
              {emailError && <p className="text-[#ef4444] text-[0.8rem] mt-1">{emailError}</p>}
            </div>

            <div className="flex flex-col gap-2.5">
              <button className="btn-blue w-full justify-center p-3.25" onClick={handleConfirmAndPay} disabled={paymentLoading}>
                {paymentLoading ? <span className="flex items-center gap-2">
                    <Loader size={16} className="[animation:spin_1s_linear_infinite]" /> Processing…
                  </span> : "Proceed to Payment →"}
              </button>
              <button className="btn-blue-outline w-full justify-center p-2.75" onClick={() => setStep("plans")} disabled={paymentLoading}>
                Cancel
              </button>
            </div>
          </div>
        </div>}

      {/* ── Plan Grid ───────────────────────────────────────────────────── */}
      <div className="pricing-header-container">
        <h2 className="page-title">Membership Tiers</h2>
        <p className="page-subtitle">Simple, transparent pricing to power your health journey. No hidden activation fees.</p>
        <div className="billing-toggle">
          <button onClick={() => setBillingPeriod("monthly")} className={`toggle-option ${billingPeriod === "monthly" ? "active" : ""}`}>Monthly Billing</button>
          <button onClick={() => setBillingPeriod("yearly")} className={`toggle-option ${billingPeriod === "yearly" ? "active" : ""}`}>Yearly Billing (20% Off)</button>
        </div>
      </div>

      <div className="pricing-grid">
        {plans.map((plan, index) => {
        const price = billingPeriod === "monthly" ? plan.priceMonthly : plan.priceYearly;
        return <div key={index} className={`gym-card pricing-card ${plan.featured ? "featured" : ""}`}>
              {plan.featured && <div className="pricing-badge">Popular</div>}
              <h3 className="plan-name">{plan.name}</h3>
              <p className="text-[0.85rem] text-[color:var(--text-secondary)] leading-[1.5] min-h-[45px]">{plan.desc}</p>
              <div className="plan-price-wrapper">
                <span className="plan-price">${price}</span>
                <span className="plan-period">/month</span>
              </div>
              <ul className="plan-features-list">
                {plan.features.map((feature, idx) => <li key={idx} className={`plan-feature-item ${!feature.included ? "disabled" : ""}`}>
                    {feature.included ? <Check size={16} className="check" /> : <X size={16} className="cross" />}
                    <span>{feature.text}</span>
                  </li>)}
              </ul>
              <button className={`${plan.featured ? "btn-blue" : "btn-blue-outline"} w-full mt-auto justify-center`} onClick={() => handleChoosePlan(plan)}>
                {plan.ctaText}
              </button>
            </div>;
      })}
      </div>

      {/* FAQ Banner */}
      <div className="gym-card mt-10 flex items-center gap-4 p-5">
        <HelpCircle size={24} className="text-[color:var(--primary)] [flex-shrink:0px]" />
        <div className="text-left">
          <h4 className="text-[0.95rem] font-semibold text-[color:var(--text-primary)]">Need custom business corporate plans?</h4>
          <p className="text-[0.85rem] text-[color:var(--text-secondary)] mt-0.5">
            We provide multi-user memberships and manager dashboards for corporate offices. Contact our support for customized onboarding solutions.
          </p>
        </div>
      </div>

      {/* Loader spin keyframes */}
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>;
};

// ── Styles ───────────────────────────────────────────────────────────────────
const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.6)",
  backdropFilter: "blur(4px)",
  zIndex: 10000,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px"
};
const closeBtnStyle: React.CSSProperties = {
  position: "absolute",
  right: 16,
  top: 16,
  border: "none",
  background: "none",
  cursor: "pointer",
  color: "var(--text-muted)",
  fontSize: 18,
  lineHeight: 1
};