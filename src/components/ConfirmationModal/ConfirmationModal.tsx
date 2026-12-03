import React from 'react';
import { X, AlertTriangle } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isDestructive?: boolean;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isDestructive = false
}) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay fixed top-0 left-0 right-0 bottom-0 [background:rgba(0,0,0,0.5)] z-9999 flex items-center justify-center [backdrop-filter:blur(4px)]" onClick={onClose}>
        <div className="modal-content [background:var(--bg-primary)] p-6 rounded-xl w-[90%] max-w-[400px] [box-shadow:0_10px_25px_rgba(0,0,0,0.2)] relative" onClick={(e) => e.stopPropagation()}>
          <button className="absolute top-4 right-4 [background:none] [border:none] text-[color:var(--text-muted)] cursor-pointer p-1 flex items-center justify-center"
            onClick={onClose}
          >
            <X size={20} />
          </button>
          
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-[48px] h-[48px] rounded-[50%] flex items-center justify-center" style={{ background: isDestructive ? "rgba(239, 68, 68, 0.1)" : "rgba(16, 185, 129, 0.1)", color: isDestructive ? "var(--danger)" : "#10b981" }}>
              <AlertTriangle size={24} />
            </div>
            
            <div>
              <h3 className="text-[1.25rem] font-bold mb-2 text-[color:var(--text-primary)]">
                {title}
              </h3>
              <p className="text-[color:var(--text-secondary)] text-[0.95rem] leading-[1.5]">
                {message}
              </p>
            </div>
          </div>
          
          <div className="flex gap-3 mt-6">
            <button className="flex-1 p-2.5 rounded-lg [border:1px_solid_var(--border-color)] [background:transparent] text-[color:var(--text-primary)] font-semibold cursor-pointer"
              onClick={onClose}
            >
              {cancelText}
            </button>
            <button className="flex-1 p-2.5 rounded-lg [border:none] text-[#fff] font-semibold cursor-pointer"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              style={{ background: isDestructive ? "var(--danger)" : "var(--primary)" }}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmationModal;
