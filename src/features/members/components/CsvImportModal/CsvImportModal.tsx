import React, { useState } from "react";
import { X, Upload, FileSpreadsheet, Loader2 } from "lucide-react";
import { useAppDispatch } from "@/app/hooks";
import { bulkImportMembersAction } from "@/features/members/memberActions";

interface Props {
  onClose: () => void;
}

export const CsvImportModal: React.FC<Props> = ({ onClose }) => {
  const dispatch = useAppDispatch();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);

  const handleImport = async () => {
    setError("");
    if (!file) {
      setError("Please select a CSV file to upload.");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    const res = await dispatch(bulkImportMembersAction(formData));
    setLoading(false);

    if (res) {
      setResult(typeof res === "object" ? res : { message: "Members imported successfully." });
    }
  };

  return (
    <div className="fixed inset-0 [background:rgba(0,0,0,0.45)] z-1000 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="[background:var(--bg-card)] rounded-[18px] w-full max-w-[540px] p-7 [box-shadow:0_8px_40px_rgba(0,0,0,0.18)]"
      >
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2.5">
            <FileSpreadsheet size={22} color="#4f46e5" />
            <h2 className="m-0 text-[19px] font-extrabold text-[color:var(--text-primary)]">Import Members from CSV</h2>
          </div>
          <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)] p-1"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="[background:var(--bg-soft)] [border:1px_solid_var(--border-color)] rounded-xl p-3.5 mb-4.5 text-[13px] text-[color:var(--text-secondary)] leading-[1.6]"
        >
          <div className="font-bold text-[color:var(--text-primary)] mb-1.5">CSV Column Instructions</div>
          <ul className="m-0 pl-4.5">
            <li>
              Standard columns: <code>fullName</code>, <code>email</code>, <code>mobileNo</code>, <code>dateOfBirth</code>, <code>bloodGroup</code>
            </li>
            <li>
              Biometric / Machine ID: include a <code>deviceUserId</code> column (or <code>User ID</code>, <code>PIN</code>, <code>EnrollNumber</code>, <code>AC-No.</code>) to link existing machine users directly.
            </li>
            <li>
              Migration fields: include <code>planEndDate</code> and <code>amountPaid</code> if migrating from another software or a biometric pendrive export.
            </li>
          </ul>
        </div>

        {result ? (
          <div>
            <div className="p-3.5 rounded-[10px] [background:color-mix(in_srgb,#22c55e_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#22c55e_28%,transparent)] text-[#166534] text-[13px] mb-4"
            >
              <div className="font-bold">{result.message || "Import completed"}</div>
              {typeof result.importedCount === "number" && (
                <div className="mt-1">Imported: <strong>{result.importedCount}</strong></div>
              )}
              {typeof result.skippedCount === "number" && (
                <div>Skipped: <strong>{result.skippedCount}</strong></div>
              )}
            </div>
            <button className="w-full py-2.75 px-0 [background:#4f46e5] text-[#fff] [border:none] rounded-[10px] font-bold cursor-pointer"
              onClick={onClose}
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <label className="flex flex-col items-center justify-center gap-2 py-7 px-4 [border:2px_dashed_var(--border-strong)] rounded-xl cursor-pointer mb-3.5"
              style={{ background: file ? "color-mix(in srgb, #3b82f6 8%, transparent)" : "var(--bg-card)" }}
            >
              <Upload size={24} color="#4f46e5" />
              <span className="text-[14px] font-semibold text-[color:var(--text-primary)]">
                {file ? file.name : "Click to choose a .csv file"}
              </span>
              <span className="text-[12px] text-[color:var(--text-secondary)]">CSV files only (.csv)</span>
              <input className="hidden"
                type="file"
                accept=".csv,text/csv"
                onChange={(e) => {
                  setError("");
                  setFile(e.target.files?.[0] || null);
                }}
              />
            </label>

            {error && (
              <div className="mb-3.5 py-2.5 px-3 [background:color-mix(in_srgb,#ef4444_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#ef4444_28%,transparent)] rounded-lg text-[#dc2626] text-[13px]">
                {error}
              </div>
            )}

            <div className="flex gap-2.5">
              <button className="flex-1 py-2.75 px-0 text-[#fff] [border:none] rounded-[10px] font-bold flex items-center justify-center gap-1.5"
                onClick={handleImport}
                disabled={loading}
                style={{ background: loading ? "#93c5fd" : "#4f46e5", cursor: loading ? "not-allowed" : "pointer" }}
              >
                {loading && <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} />}
                {loading ? "Importing..." : "Upload & Import"}
              </button>
              <button className="flex-1 py-2.75 px-0 [background:var(--bg-card)] text-[color:var(--text-secondary)] [border:1.5px_solid_var(--border-color)] rounded-[10px] font-bold cursor-pointer"
                onClick={onClose}
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
