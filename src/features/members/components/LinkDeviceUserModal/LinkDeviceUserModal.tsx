import React, { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchDevicesAction } from "@/features/devices/deviceActions";
import { updateMemberDeviceUserAction } from "@/features/members/memberActions";

interface Props {
  member: any;
  onClose: () => void;
  onUpdated?: (result: any) => void;
}

export const LinkDeviceUserModal: React.FC<Props> = ({ member, onClose, onUpdated }) => {
  const dispatch = useAppDispatch();
  const { devices } = useAppSelector((state) => state.device);

  const [deviceUserId, setDeviceUserId] = useState(
    member?.deviceUserId !== undefined && member?.deviceUserId !== null
      ? String(member.deviceUserId)
      : ""
  );
  const [biometricDeviceId, setBiometricDeviceId] = useState(
    member?.biometricDeviceId?._id || member?.biometricDeviceId || ""
  );
  const [pushToDevice, setPushToDevice] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (!devices || devices.length === 0) {
      dispatch(fetchDevicesAction());
    }
  }, [dispatch, devices?.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!deviceUserId.trim()) {
      setError("Device User ID is required.");
      return;
    }

    const memberId = member?._id || member?.id;
    if (!memberId) return;

    setSaving(true);
    const payload: { deviceUserId: number; biometricDeviceId?: string; pushToDevice: boolean } = {
      deviceUserId: Number(deviceUserId),
      pushToDevice,
    };
    if (biometricDeviceId) {
      payload.biometricDeviceId = biometricDeviceId;
    }

    const res = await dispatch(updateMemberDeviceUserAction(memberId, payload));
    setSaving(false);

    if (res) {
      setResult(res);
      if (onUpdated) onUpdated(res);
    }
  };

  return (
    <div className="fixed inset-0 [background:rgba(0,0,0,0.5)] z-10050 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="[background:var(--bg-card)] rounded-2xl w-full max-w-[440px] p-6 [box-shadow:0_12px_40px_rgba(0,0,0,0.2)]"
      >
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="m-0 text-[18px] font-extrabold text-[color:var(--text-primary)]">
              Link Machine User ID
            </h3>
            <p className="mt-1 mr-0 mb-0 ml-0 text-[13px] text-[color:var(--text-secondary)]">
              {member?.fullName || member?.name}
            </p>
          </div>
          <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)] p-1"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        {result ? (
          <div>
            <div className="p-3.5 rounded-[10px] [background:color-mix(in_srgb,#22c55e_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#22c55e_28%,transparent)] text-[#166534] text-[13px] mb-4"
            >
              <div className="font-bold mb-1">{result.message || "Machine User ID updated"}</div>
              <div>Device User ID: <strong>{result.member?.deviceUserId}</strong></div>
              {result.machineSync && (
                <div className="mt-1">
                  Machine Sync: <strong>{typeof result.machineSync === "string" ? result.machineSync : result.machineSync.status || (result.machineSync.success ? "Synced" : "Failed")}</strong>
                  {result.machineSync.message ? ` — ${result.machineSync.message}` : ""}
                </div>
              )}
            </div>
            <button className="w-full py-2.5 px-0 bg-primary text-[#fff] [border:none] rounded-[10px] font-bold cursor-pointer"
              onClick={onClose}
            >
              Done
            </button>
          </div>
        ) : (
          <form className="flex flex-col gap-3.5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-[13px] font-bold text-[color:var(--text-primary)] mb-1.5">
                Device User ID
              </label>
              <input className="w-full py-2.5 px-3 [border:1.5px_solid_var(--border-color)] rounded-[10px] text-[14px] box-border"
                type="number"
                min="1"
                value={deviceUserId}
                onChange={(e) => setDeviceUserId(e.target.value)}
                placeholder="e.g. 101"
              />
            </div>

            <div>
              <label className="block text-[13px] font-bold text-[color:var(--text-primary)] mb-1.5">
                Biometric Device (Optional)
              </label>
              <select className="w-full py-2.5 px-3 [border:1.5px_solid_var(--border-color)] rounded-[10px] text-[14px] [background:var(--bg-card)] box-border"
                value={biometricDeviceId}
                onChange={(e) => setBiometricDeviceId(e.target.value)}
              >
                <option value="">-- Default / Auto --</option>
                {devices.map((d: any) => (
                  <option key={d._id || d.id} value={d._id || d.id}>
                    {d.name} ({d.provider} - {d.serialNumber})
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2 text-[13px] text-[color:var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={pushToDevice}
                onChange={(e) => setPushToDevice(e.target.checked)}
              />
              Push user to biometric machine immediately
            </label>

            {error && (
              <div className="py-2 px-3 [background:color-mix(in_srgb,#ef4444_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#ef4444_28%,transparent)] rounded-lg text-[#dc2626] text-[13px]">
                {error}
              </div>
            )}

            <div className="flex gap-2.5 mt-1">
              <button className="flex-1 py-2.5 px-0 text-[#fff] [border:none] rounded-[10px] font-bold flex items-center justify-center gap-1.5"
                type="submit"
                disabled={saving}
                style={{ background: saving ? "color-mix(in srgb, var(--primary) 45%, white)" : "var(--primary)", cursor: saving ? "not-allowed" : "pointer" }}
              >
                {saving && <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} />}
                {saving ? "Saving..." : "Save & Link"}
              </button>
              <button className="flex-1 py-2.5 px-0 [background:var(--bg-card)] text-[color:var(--text-secondary)] [border:1.5px_solid_var(--border-color)] rounded-[10px] font-bold cursor-pointer"
                type="button"
                onClick={onClose}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
