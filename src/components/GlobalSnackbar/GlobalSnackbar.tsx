import React, { useEffect } from "react";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { hideSnackbar } from "./snackbarSlice";

// ─────────────────────────────────────────────────────────────────────────────
// GlobalSnackbar — mounted ONCE in App.tsx.
// It auto-shows whenever any Redux action calls showSnackbar().
// ─────────────────────────────────────────────────────────────────────────────

const AUTO_HIDE_MS = 4000;

const VARIANTS = {
  success: { icon: CheckCircle2, className: "bg-[#2e7d32]" },
  error: { icon: AlertCircle, className: "bg-[#d32f2f]" },
  warning: { icon: AlertTriangle, className: "bg-[#ed6c02]" },
  info: { icon: Info, className: "bg-[#0288d1]" },
} as const;

const GlobalSnackbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const { open, message, type } = useAppSelector((state) => state.snackbar);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => dispatch(hideSnackbar()), AUTO_HIDE_MS);
    return () => clearTimeout(timer);
  }, [open, message, type, dispatch]);

  const { icon: Icon, className } = VARIANTS[type];

  return (
    <div
      role="alert"
      aria-live="polite"
      className={`fixed top-2 right-2 z-[99999] flex min-w-[280px] max-w-[calc(100vw-16px)] min-[600px]:top-6 min-[600px]:right-6 items-start gap-3 rounded-[10px] px-4 py-3 text-sm font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-all duration-200 ${className} ${
        open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      <Icon size={20} className="mt-px shrink-0" />
      <span className="flex-1 leading-5">{message}</span>
      <button
        type="button"
        aria-label="Close"
        onClick={() => dispatch(hideSnackbar())}
        className="-mr-1 shrink-0 cursor-pointer rounded p-0.5 opacity-90 hover:bg-white/15 hover:opacity-100"
      >
        <X size={18} />
      </button>
    </div>
  );
};

export default GlobalSnackbar;
