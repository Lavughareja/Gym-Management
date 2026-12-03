import React, { useState } from "react";
import { X, Plus, Minus, Loader } from "lucide-react";
import { createAiCreditOrderApi, verifyAiCreditSignatureApi } from "@/features/payments/paymentApi";
import { useAppDispatch } from "@/app/hooks";
import { showSnackbar } from "@/components/GlobalSnackbar/snackbarSlice";

// Declare Razorpay on window
declare global {
  interface Window {
    Razorpay: any;
  }
}

interface Props {
  onClose: () => void;
  onSuccess: (newTotalCredits: number) => void;
  userEmail: string;
}

const loadRazorpayScript = (): Promise<boolean> =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

export const PurchaseAICreditsModal: React.FC<Props> = ({ onClose, onSuccess, userEmail }) => {
  const dispatch = useAppDispatch();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const pricePerCredit = 5;

  const handleIncrement = () => setQuantity((q) => q + 1);
  const handleDecrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handlePayNow = async () => {
    setLoading(true);
    try {
      const isLoaded = await loadRazorpayScript();
      if (!isLoaded) {
        dispatch(showSnackbar({ message: "Razorpay SDK failed to load. Check your internet connection.", type: "error" }));
        setLoading(false);
        return;
      }

      // Create Order
      const orderRes = await createAiCreditOrderApi({ quantity });
      const { orderId, amount, currency } = orderRes.data.order;

      if (orderRes.data.isMock) {
        // Mock Flow
        const verifyRes = await verifyAiCreditSignatureApi({
          razorpayOrderId: orderId,
          razorpayPaymentId: "mock_payment_id",
          razorpaySignature: "mock_signature"
        });
        dispatch(showSnackbar({ message: "Mock Payment Successful! Credits added.", type: "success" }));
        onSuccess(verifyRes.data.aiCredits);
        onClose();
        return;
      }

      // Real Flow
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "YOUR_RAZORPAY_KEY",
        amount: amount.toString(),
        currency,
        name: "GymInvite Gym",
        description: `Purchase ${quantity} AI Credits`,
        order_id: orderId,
        handler: async function (response: any) {
          try {
            const verifyRes = await verifyAiCreditSignatureApi({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            dispatch(showSnackbar({ message: "Payment Successful! Credits added.", type: "success" }));
            onSuccess(verifyRes.data.aiCredits);
            onClose();
          } catch (err: any) {
            dispatch(showSnackbar({ message: err?.response?.data?.message || "Payment verification failed", type: "error" }));
          }
        },
        prefill: {
          email: userEmail,
        },
        theme: {
          color: "#2563eb",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        dispatch(showSnackbar({ message: response.error.description || "Payment failed", type: "error" }));
      });
      rzp.open();

    } catch (err: any) {
      dispatch(showSnackbar({ message: err?.response?.data?.message || "Failed to initiate payment", type: "error" }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay flex items-center justify-center fixed top-0 left-0 right-0 bottom-0 bg-[rgba(0,0,0,0.5)] z-1000">
      <div className="modal-content [background:var(--bg-primary)] p-6 rounded-xl w-full max-w-[400px] relative [border:1px_solid_var(--border-color)]">
        <button className="absolute top-4 right-4 [background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={onClose}>
          <X size={20} />
        </button>

        <h3 className="text-[1.25rem] font-bold mb-2 text-[color:var(--text-primary)]">Purchase AI Credits</h3>
        <p className="text-[color:var(--text-secondary)] text-[0.9rem] mb-6">Generate personalized diet plans using AI.</p>

        <div className="flex justify-between items-center py-3 px-4 [background:var(--bg-secondary)] rounded-lg mb-5">
          <span className="font-semibold text-[color:var(--text-primary)]">Price Per Credit</span>
          <span className="font-bold text-[color:var(--primary)]">₹{pricePerCredit}</span>
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-semibold text-[color:var(--text-primary)] text-[0.95rem]">Select Quantity</label>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] text-[color:var(--text-primary)]"
              onClick={handleDecrement}
              disabled={quantity <= 1}
              style={{ cursor: quantity > 1 ? "pointer" : "not-allowed" }}
            >
              <Minus size={18} />
            </button>
            <input className="flex-1 p-2.5 text-center [border:1px_solid_var(--border-color)] rounded-lg [background:var(--bg-primary)] text-[color:var(--text-primary)] font-bold text-[1.1rem]"
              type="number"
              value={quantity}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setQuantity(val > 0 ? val : 1);
              }}
            />
            <button className="p-2 rounded-lg [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] cursor-pointer text-[color:var(--text-primary)]"
              onClick={handleIncrement}
            >
              <Plus size={18} />
            </button>
          </div>
        </div>

        <div className="[background:var(--primary-light)] p-4 rounded-lg mb-6 [border:1px_solid_var(--primary)]">
          <div className="flex justify-between mb-2">
            <span className="text-[color:var(--primary)] font-semibold">Total Credits:</span>
            <span className="text-[color:var(--primary)] font-bold">{quantity}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[color:var(--primary)] font-semibold">Total Amount:</span>
            <span className="text-[color:var(--primary)] font-extrabold text-[1.1rem]">₹{quantity * pricePerCredit}</span>
          </div>
        </div>

        <button
          onClick={handlePayNow}
          disabled={loading || quantity <= 0}
          className="btn-blue w-full p-3 justify-center text-[1rem]"
          style={{ opacity: (loading || quantity <= 0) ? 0.7 : 1 }}
        >
          {loading ? <Loader size={20} style={{ animation: "spin 1s linear infinite" }} /> : `Pay ₹${quantity * pricePerCredit} Now`}
        </button>
      </div>
    </div>
  );
};

export default PurchaseAICreditsModal;
