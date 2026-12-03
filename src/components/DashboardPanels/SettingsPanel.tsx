import React, { useEffect, useState, useRef } from "react";
import { Plus, X, Laptop, ShieldCheck, Wifi, MapPin, Loader, Image, Copy, Check, RefreshCw, Users, Pencil, Plug } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../utils/reduxHooks";
import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import {
  fetchDevicesAction,
  addDeviceAction,
  updateDeviceAction,
  deleteDeviceAction,
  testDeviceConnectionAction,
  syncDeviceLogsAction,
  syncAllDevicesAction,
} from "../../redux/actions/deviceActions";
import { getMachineUsersApi, getDiscoveredDevicesApi, requestMachineUsersApi, type MachineUser, type DeviceProvider, type ConnectionMode } from "../../services/apis/biometricApis";
import { CONNECTION_METHODS, SetupGuide, BridgeAgentManager, modeLabel } from "./BiometricSetup";
import { getGymInvoiceSettingsApi, updateGymInvoiceSettingsApi } from "../../services/apis/invoiceApis";
import { getOwnerBrandingApi, updateOwnerBrandingApi, uploadOwnerLogoApi, checkSubdomainApi } from "../../services/apis/whiteLabelApis";
import { setGymBranding } from "../../redux/slices/whiteLabelSlice";
import { showSnackbar } from "../../redux/slices/snackbarSlice";
import { upgradeOrderApi, verifyUpgradeApi } from "../../services/apis/paymentApis";
import { loadRazorpay } from "../../utils/razorpayUtils";

interface Props {
  gymName: string;
}

const overlayStyle: React.CSSProperties = {
  position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1000,
  display: "flex", alignItems: "center", justifyContent: "center", padding: 20
};

const SettingsPanel: React.FC<Props> = ({ gymName }) => {
  const dispatch = useAppDispatch();
  const { devices, loading } = useAppSelector((state) => state.device);
  const { branding } = useSelector((state: RootState) => state.whiteLabel);
  const { user }: any = useSelector((state: RootState) => state.auth);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [showDeviceModal, setShowDeviceModal] = useState(false);
  const [editingDevice, setEditingDevice] = useState<any>(null);
  const [deviceForm, setDeviceForm] = useState({ name: "", serialNumber: "", provider: "zkteco", ipAddress: "", port: "4370", commPassword: "0", machineDeviceId: "1", connectionMode: "adms" as ConnectionMode, timezoneOffsetMinutes: "330" });
  const [deviceFormError, setDeviceFormError] = useState("");
  const [savingDevice, setSavingDevice] = useState(false);
  const [syncingAll, setSyncingAll] = useState(false);
  const [discovered, setDiscovered] = useState<{ serialNumber: string; ip?: string | null; lastSeenAt: string }[]>([]);
  const [machineUsersDeviceId, setMachineUsersDeviceId] = useState<string | null>(null);
  const [deviceActionLoading, setDeviceActionLoading] = useState<Record<string, string>>({});
  const [syncLogResults, setSyncLogResults] = useState<Record<string, any>>({});
  const [machineUsersModal, setMachineUsersModal] = useState<{ deviceName: string; loading: boolean; total: number; users: any[]; error?: string } | null>(null);

  const [invoiceSettings, setInvoiceSettings] = useState({ address: "", phone: "", gstNumber: "", invoiceTerms: "" });
  const [savingInvoice, setSavingInvoice] = useState(false);

  // ── Branding state ────────────────────────────────────────────────────────
  const [brandingForm, setBrandingForm] = useState({
    gymName: branding.gymName,
    primaryColor: branding.primaryColor,
    secondaryColor: branding.secondaryColor,
    tagline: branding.tagline || "",
    subdomain: branding.subdomain || "",
  });
  const [savingBranding, setSavingBranding] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [checkingSubdomain, setCheckingSubdomain] = useState(false);
  const [subdomainStatus, setSubdomainStatus] = useState<"available" | "taken" | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    dispatch(fetchDevicesAction());
    fetchInvoiceSettings();
    fetchBranding();
  }, [dispatch]);


  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgrading, setUpgrading] = useState(false);

  const handleUpgradePlan = async (plan: string) => {
    setUpgrading(true);
    try {
      const isLoaded = await loadRazorpay();
      if (!isLoaded) {
        dispatch(showSnackbar({ message: "Razorpay failed to load", type: "error" }));
        setUpgrading(false);
        return;
      }

      const res = await upgradeOrderApi({ plan });
      const { order, isMock } = res.data;

      if (isMock) {
        const verifyRes = await verifyUpgradeApi({
          razorpayOrderId: order.orderId,
          razorpayPaymentId: "mock_payment_123",
          razorpaySignature: "mock_signature_123"
        });
        dispatch(showSnackbar({ message: verifyRes.data.message || "Plan upgraded!", type: "success" }));
        setShowUpgradeModal(false);
        setUpgrading(false);
        // Refresh page or user to update plan status
        window.location.reload();
        return;
      }

      const options = {
        key: res.data.key || import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_StgMX0peQZajFc',
        amount: order.amount,
        currency: order.currency,
        name: branding.gymName,
        description: "Plan Upgrade",
        order_id: order.orderId,
        handler: async function (response: any) {
          try {
            const verifyRes = await verifyUpgradeApi({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            dispatch(showSnackbar({ message: verifyRes.data.message || "Plan upgraded!", type: "success" }));
            setShowUpgradeModal(false);
            window.location.reload();
          } catch (err: any) {
            dispatch(showSnackbar({ message: err.response?.data?.message || "Payment verification failed", type: "error" }));
          }
        },
        prefill: {
          email: order.email,
        },
        theme: {
          color: branding.primaryColor || "#3b82f6",
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on("payment.failed", function (response: any) {
        dispatch(showSnackbar({ message: response.error.description, type: "error" }));
      });
      rzp.open();
      
    } catch (err: any) {
      dispatch(showSnackbar({ message: err.response?.data?.message || "Failed to upgrade plan", type: "error" }));
    } finally {
      setUpgrading(false);
    }
  };

  const upgradePlans = [
    {
      id: "starter",
      name: "Starter",
      desc: "For small gyms just getting started.",
      price: "₹1,999",
      features: ["Up to 100 Members", "Basic Reports", "Email Support", "1 Branch", "1 Admin"],
      isPopular: false,
    },
    {
      id: "plus",
      name: "Plus",
      desc: "Perfect for growing fitness centers.",
      price: "₹2,999",
      features: ["Up to 500 Members", "Advanced Analytics", "Priority Support", "2 Branches", "5 Staff Members"],
      isPopular: false,
    },
    {
      id: "professional",
      name: "Professional",
      desc: "Everything you need to scale rapidly.",
      price: "₹4,999",
      features: ["Unlimited Members", "Biometric Integration", "WhatsApp Automation", "5 Branches", "Unlimited Staff"],
      isPopular: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      desc: "For large franchises and networks.",
      price: "₹9,999",
      features: ["Unlimited Everything", "Custom Development", "Dedicated Account Manager", "White-label App", "API Access"],
      isPopular: false,
    },
  ];

  const UpgradePlanModal = () => {
    if (!showUpgradeModal) return null;
    return (
      <div style={overlayStyle}>
        <div style={{ background: "white", borderRadius: 16, width: "100%", maxWidth: 900, position: "relative", maxHeight: "90vh", overflowY: "auto" }}>
          {/* Header */}
          <div style={{ padding: "28px 32px 20px", borderBottom: "1px solid #f1f5f9", position: "sticky", top: 0, background: "white", zIndex: 1, borderRadius: "16px 16px 0 0" }}>
            <button onClick={() => setShowUpgradeModal(false)} style={{ position: "absolute", top: 20, right: 20, background: "none", border: "none", cursor: "pointer", padding: 4 }}>
              <X size={22} color="#64748b" />
            </button>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0f172a", margin: 0 }}>Upgrade Your Plan</h2>
            <p style={{ color: "#64748b", marginTop: 4, marginBottom: 0 }}>Simple, transparent pricing. No hidden fees.</p>
          </div>

          {/* Plans Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16, padding: "24px 32px 32px" }}>
            {upgradePlans.map(p => (
              <div key={p.id} style={{
                border: p.isPopular ? "2px solid var(--primary)" : "1px solid #e2e8f0",
                borderRadius: 16,
                padding: 24,
                position: "relative",
                boxShadow: p.isPopular ? "0 8px 32px rgba(59,130,246,0.15)" : "0 1px 4px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
              }}>
                {p.isPopular && (
                  <div style={{
                    position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)",
                    background: "linear-gradient(90deg, var(--primary), #6366f1)",
                    color: "white", padding: "3px 14px", borderRadius: 20,
                    fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                    whiteSpace: "nowrap"
                  }}>
                    Most Popular
                  </div>
                )}

                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{p.name}</h3>
                <p style={{ fontSize: "0.78rem", color: "#94a3b8", marginBottom: 16, minHeight: 32 }}>{p.desc}</p>

                <div style={{ marginBottom: 20 }}>
                  <span style={{ fontSize: "1.8rem", fontWeight: 800, color: "#0f172a" }}>{p.price}</span>
                  <span style={{ color: "#94a3b8", fontSize: "0.85rem" }}>/mo</span>
                </div>

                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", flex: 1 }}>
                  {p.features.map((feat, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 10, fontSize: "0.82rem", color: "#475569" }}>
                      <Check size={15} color="var(--primary)" style={{ flexShrink: 0, marginTop: 1 }} />
                      {feat}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleUpgradePlan(p.id)}
                  disabled={upgrading}
                  style={{
                    width: "100%",
                    padding: "10px 0",
                    borderRadius: 10,
                    border: "none",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    cursor: upgrading ? "not-allowed" : "pointer",
                    background: p.isPopular ? "var(--primary)" : "#0f172a",
                    color: "white",
                    transition: "opacity 0.2s",
                    opacity: upgrading ? 0.7 : 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  {upgrading ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : "Select Plan"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

    const fetchInvoiceSettings = async () => {
    try {
      const res = await getGymInvoiceSettingsApi();
      if (res.data.settings) {
        setInvoiceSettings({
          address: res.data.settings.address || "",
          phone: res.data.settings.phone || "",
          gstNumber: res.data.settings.gstNumber || "",
          invoiceTerms: res.data.settings.invoiceTerms || ""
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBranding = async () => {
    try {
      const res = await getOwnerBrandingApi();
      const b = res.data.branding || res.data;
      if (b) {
        setBrandingForm({
          gymName: b.gymName || "",
          primaryColor: b.primaryColor || "#2563eb",
          secondaryColor: b.secondaryColor || "#1d4ed8",
          tagline: b.tagline || "",
          subdomain: b.subdomain || "",
        });
        dispatch(setGymBranding(b));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveInvoiceSettings = async () => {
    setSavingInvoice(true);
    try {
      await updateGymInvoiceSettingsApi(invoiceSettings);
      dispatch(showSnackbar({ message: "Invoice settings updated successfully", type: "success" }));
    } catch (err: any) {
      dispatch(showSnackbar({ message: err?.response?.data?.message || "Failed to update settings", type: "error" }));
    } finally {
      setSavingInvoice(false);
    }
  };

  const handleSaveBranding = async () => {
    setSavingBranding(true);
    try {
      const res = await updateOwnerBrandingApi(brandingForm);
      const updated = res.data.branding || res.data;
      dispatch(setGymBranding(updated));
      dispatch(showSnackbar({ message: "Gym branding updated successfully", type: "success" }));
    } catch (err: any) {
      dispatch(showSnackbar({ message: err?.response?.data?.message || "Failed to update branding", type: "error" }));
    } finally {
      setSavingBranding(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    const formData = new FormData();
    formData.append("logo", e.target.files[0]);
    setUploadingLogo(true);
    try {
      const res = await uploadOwnerLogoApi(formData);
      const logoUrl = res.data.logoUrl;
      dispatch(setGymBranding({ ...branding, logoUrl }));
      dispatch(showSnackbar({ message: "Logo uploaded successfully", type: "success" }));
    } catch (err: any) {
      dispatch(showSnackbar({ message: err?.response?.data?.message || "Logo upload failed", type: "error" }));
    } finally {
      setUploadingLogo(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleCheckSubdomain = async () => {
    if (!brandingForm.subdomain.trim()) return;
    setCheckingSubdomain(true);
    setSubdomainStatus(null);
    try {
      const res = await checkSubdomainApi(brandingForm.subdomain.trim());
      setSubdomainStatus(res.data.available ? "available" : "taken");
    } catch {
      setSubdomainStatus("taken");
    } finally {
      setCheckingSubdomain(false);
    }
  };

  const handleCopyCode = () => {
    if (branding.gymCode) {
      navigator.clipboard.writeText(branding.gymCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const openAddModal = () => {
    setEditingDevice(null);
    setDeviceForm({ name: "", serialNumber: "", provider: "zkteco", ipAddress: "", port: "4370", commPassword: "0", machineDeviceId: "1", connectionMode: "adms" as ConnectionMode, timezoneOffsetMinutes: "330" });
    setDeviceFormError("");
    setShowDeviceModal(true);
    getDiscoveredDevicesApi().then((r) => setDiscovered(r.data.devices || [])).catch(() => setDiscovered([]));
  };

  const openEditModal = (d: any) => {
    setEditingDevice(d);
    setDeviceForm({ name: d.name || "", serialNumber: d.serialNumber || "", provider: (d.provider || "zkteco").toLowerCase(), ipAddress: d.ipAddress || "", port: d.port != null ? String(d.port) : "4370", commPassword: "", machineDeviceId: d.machineDeviceId != null ? String(d.machineDeviceId) : "1", connectionMode: (d.connectionMode || "adms") as ConnectionMode, timezoneOffsetMinutes: d.timezoneOffsetMinutes != null ? String(d.timezoneOffsetMinutes) : "330" });
    setDeviceFormError("");
    setShowDeviceModal(true);
  };

  const handleSaveDevice = async () => {
    setDeviceFormError("");
    if (!deviceForm.name.trim()) { setDeviceFormError("Device name is required."); return; }
    if (!deviceForm.serialNumber.trim()) { setDeviceFormError("Serial number is required."); return; }
    if ((deviceForm.connectionMode === "direct" || deviceForm.connectionMode === "agent") && !deviceForm.ipAddress.trim()) { setDeviceFormError("IP address is required for this connection method."); return; }
    const payload: any = { name: deviceForm.name.trim(), serialNumber: deviceForm.serialNumber.trim(), provider: deviceForm.provider, connectionMode: deviceForm.connectionMode, timezoneOffsetMinutes: Number(deviceForm.timezoneOffsetMinutes) };
    if (deviceForm.ipAddress.trim()) payload.ipAddress = deviceForm.ipAddress.trim();
    if (deviceForm.port) payload.port = Number(deviceForm.port);
    if (deviceForm.machineDeviceId) payload.machineDeviceId = Number(deviceForm.machineDeviceId);
    if (deviceForm.commPassword) payload.commPassword = deviceForm.commPassword;
    setSavingDevice(true);
    const ok = editingDevice
      ? await dispatch(updateDeviceAction(editingDevice._id || editingDevice.id, payload))
      : await dispatch(addDeviceAction(payload));
    setSavingDevice(false);
    if (ok) setShowDeviceModal(false);
  };

  const handleTestConn = async (id: string) => {
    setDeviceActionLoading(p => ({ ...p, [id]: "test" }));
    await dispatch(testDeviceConnectionAction(id));
    setDeviceActionLoading(p => { const n = { ...p }; delete n[id]; return n; });
  };

  const handleSyncLogs = async (id: string) => {
    setDeviceActionLoading(p => ({ ...p, [id]: "sync" }));
    const res = await dispatch(syncDeviceLogsAction(id));
    if (res) setSyncLogResults(p => ({ ...p, [id]: res }));
    setDeviceActionLoading(p => { const n = { ...p }; delete n[id]; return n; });
  };

  const handleMachineUsers = async (device: any) => {
    const id = device._id || device.id;
    setMachineUsersDeviceId(id);
    setMachineUsersModal({ deviceName: device.name, loading: true, total: 0, users: [] });
    try {
      const res = await getMachineUsersApi(id);
      setMachineUsersModal({ deviceName: device.name, loading: false, total: res.data?.totalMachineUsers ?? res.data?.users?.length ?? 0, users: res.data?.users || [] });
    } catch (e: any) {
      setMachineUsersModal({ deviceName: device.name, loading: false, total: 0, users: [], error: e?.response?.data?.message || "Failed to load" });
    }
  };

  const handleSyncAll = async () => { setSyncingAll(true); await dispatch(syncAllDevicesAction()); setSyncingAll(false); };

  return (
    <div className="page-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 className="page-title">Gym Settings</h2>
          <p className="page-subtitle">Manage devices and configurations for {gymName}</p>
        </div>
      </div>

      <div className="dashboard-grid">
        {user?.role === 'admin' && (
          <div className="gym-card" style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)" }}>Subscription Plan</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: 4 }}>
                Current Plan: <span style={{ fontWeight: 600, color: "var(--primary)" }}>{user.paymentStatus ? "Premium" : "Free Trial"}</span> 
                {user.planEndDate && ` (Expires on ${new Date(user.planEndDate).toLocaleDateString('en-GB')})`}
              </p>
            </div>
            <button className="btn-blue" onClick={() => setShowUpgradeModal(true)}>
              Upgrade / Manage Plan
            </button>
          </div>
        )}
        <div className="gym-card" style={{ gridColumn: "1 / -1" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)" }}>Biometric Devices</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: 4 }}>Connected hardware for attendance</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {devices.length > 0 && (
                <button className="btn-blue-outline" style={{ padding: "6px 12px", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: 5 }} disabled={syncingAll} onClick={handleSyncAll}>
                  {syncingAll ? <Loader size={13} style={{ animation: "spin 1s linear infinite" }} /> : <RefreshCw size={13} />}
                  {syncingAll ? "Syncing..." : "Sync All Devices"}
                </button>
              )}
              <button className="btn-blue-outline" style={{ padding: "6px 12px", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: 5 }} onClick={openAddModal}>
                <Plus size={13} /> Add Device
              </button>
            </div>
          </div>

          {loading ? (
            <div style={{ display: "flex", justifyContent: "center", padding: "20px" }}><Loader size={24} style={{ animation: "spin 1s linear infinite", color: "var(--primary)" }} /></div>
          ) : devices.length === 0 ? (
            <div style={{ textAlign: "center", padding: "30px 20px", border: "1px dashed var(--border-color)", borderRadius: 8 }}>
              <Laptop size={32} style={{ color: "var(--text-muted)", margin: "0 auto 12px" }} />
              <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: 12 }}>No devices configured</p>
              <button className="btn-blue" style={{ margin: "0 auto", padding: "6px 16px", fontSize: "0.8rem" }} onClick={openAddModal}>Configure Now</button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {devices.map((device: any) => {
                const dId = device._id || device.id;
                const act = deviceActionLoading[dId];
                const sr = syncLogResults[dId];
                return (
                  <div key={dId} style={{ padding: "14px 16px", background: "var(--bg-secondary)", borderRadius: 10, border: "1px solid var(--border-color)" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 42, height: 42, borderRadius: 8, background: "rgba(37,99,235,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <Laptop size={20} style={{ color: "var(--primary)" }} />
                        </div>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                            <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>{device.name}</span>
                            <span className={`checkin-status ${(device.status || "").toLowerCase() === "online" ? "status-active" : "status-inactive"}`}>{device.status || "Offline"}</span>
                            <span style={{ fontSize: "0.7rem", padding: "2px 7px", borderRadius: 4, background: "rgba(16,185,129,0.12)", color: "#047857", fontWeight: 600 }}>{modeLabel(device.connectionMode)}</span>
                            {device.hasCommPassword && <span style={{ fontSize: "0.7rem", padding: "2px 7px", borderRadius: 4, background: "rgba(79,70,229,0.1)", color: "var(--primary)", fontWeight: 600 }}>Comm Key</span>}
                          </div>
                          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 3 }}>
                            {device.provider} · SN: {device.serialNumber}
                            {device.ipAddress && device.connectionMode !== "adms" ? ` · ${device.ipAddress}:${device.port || 4370}` : ""}
                            {device.machineDeviceId != null ? ` · Machine ID: ${device.machineDeviceId}` : ""}
                          </div>
                          {(device.lastSyncAt || device.lastPing) && (
                            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: 2 }}>
                              {device.lastSyncAt ? `Last Sync: ${new Date(device.lastSyncAt).toLocaleString()}` : ""}
                              {device.lastSyncAt && device.lastPing ? " · " : ""}
                              {device.lastPing ? `Last Ping: ${new Date(device.lastPing).toLocaleString()}` : ""}
                              {device.lastPunchAt ? ` · Last Punch: ${new Date(device.lastPunchAt).toLocaleString()}` : ""}
                              {device.pendingCommands > 0 ? ` · ${device.pendingCommands} pending to device` : ""}
                            </div>
                          )}
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                        <button className="btn-blue-outline" style={{ fontSize: "0.75rem", padding: "5px 9px", display: "flex", alignItems: "center", gap: 4 }} disabled={!!act} onClick={() => handleTestConn(dId)}>
                          {act === "test" ? <Loader size={12} style={{ animation: "spin 1s linear infinite" }} /> : <Plug size={12} />} Test Connection
                        </button>
                        <button className="btn-blue-outline" style={{ fontSize: "0.75rem", padding: "5px 9px", display: "flex", alignItems: "center", gap: 4 }} disabled={!!act} onClick={() => handleSyncLogs(dId)}>
                          {act === "sync" ? <Loader size={12} style={{ animation: "spin 1s linear infinite" }} /> : <RefreshCw size={12} />} Sync Logs
                        </button>
                        <button className="btn-blue-outline" style={{ fontSize: "0.75rem", padding: "5px 9px", display: "flex", alignItems: "center", gap: 4 }} onClick={() => handleMachineUsers(device)}>
                          <Users size={12} /> Machine Users
                        </button>
                        <button className="btn-blue-outline" style={{ fontSize: "0.75rem", padding: "5px 9px", display: "flex", alignItems: "center", gap: 4 }} onClick={() => openEditModal(device)}>
                          <Pencil size={12} /> Edit
                        </button>
                        <button className="btn-blue-outline" style={{ fontSize: "0.75rem", padding: "5px 9px", borderColor: "#ef4444", color: "#ef4444" }} onClick={() => { if (window.confirm(`Remove ${device.name}?`)) dispatch(deleteDeviceAction(dId)); }}>
                          Remove
                        </button>
                      </div>
                    </div>
                    {sr && (
                      <div style={{ marginTop: 8, padding: "7px 10px", borderRadius: 6, background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.25)", fontSize: "0.78rem" }}>
                        {sr.mode && sr.mode !== "direct" ? (sr.note || sr.message) : <>Fetched: {sr.totalFetched ?? 0} · Saved: {sr.matchedAndSaved ?? 0} · Skipped: {sr.duplicatesSkipped ?? 0}</>}
                        {sr.unmatchedDeviceUserIds?.length > 0 && ` · Unmatched IDs: ${sr.unmatchedDeviceUserIds.join(", ")}`}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          <BridgeAgentManager />
        </div>

        <div className="gym-card">
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: 20 }}>Preferences</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              { icon: ShieldCheck, title: "Access Control", desc: "Require biometric scan for gym entry", active: true },
              { icon: Wifi, title: "Offline Sync", desc: "Sync attendance when device reconnects", active: true },
              { icon: MapPin, title: "Location Tracking", desc: "Log branch location for staff check-ins", active: false }
            ].map((setting, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <setting.icon size={18} style={{ color: "var(--text-muted)", marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--text-primary)" }}>{setting.title}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: 2 }}>{setting.desc}</div>
                  </div>
                </div>
                <label className="switch" style={{ transform: "scale(0.8)", margin: 0 }}>
                  <input type="checkbox" defaultChecked={setting.active} />
                  <span className="slider" />
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="gym-card">
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: 20 }}>Invoice Details</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label className="form-label">Gym Address</label>
              <textarea 
                value={invoiceSettings.address} 
                onChange={e => setInvoiceSettings({ ...invoiceSettings, address: e.target.value })} 
                placeholder="Enter gym's physical address" 
                className="form-input" 
                style={{ resize: "vertical", minHeight: 60 }} 
              />
            </div>
            <div>
              <label className="form-label">Contact Phone</label>
              <input 
                type="text" 
                value={invoiceSettings.phone} 
                onChange={e => setInvoiceSettings({ ...invoiceSettings, phone: e.target.value })} 
                placeholder="Contact number for invoices" 
                className="form-input" 
              />
            </div>
            <div>
              <label className="form-label">GST / Tax Number (Optional)</label>
              <input 
                type="text" 
                value={invoiceSettings.gstNumber} 
                onChange={e => setInvoiceSettings({ ...invoiceSettings, gstNumber: e.target.value })} 
                placeholder="e.g., 22AAAAA0000A1Z5" 
                className="form-input" 
              />
            </div>
            <div>
              <label className="form-label">Terms and Conditions (Optional)</label>
              <textarea 
                value={invoiceSettings.invoiceTerms} 
                onChange={e => setInvoiceSettings({ ...invoiceSettings, invoiceTerms: e.target.value })} 
                placeholder="Any T&C printed at the bottom of the invoice" 
                className="form-input" 
                style={{ resize: "vertical", minHeight: 60 }} 
              />
            </div>
            <button 
              className="btn-blue" 
              style={{ marginTop: 8, justifyContent: "center" }}
              disabled={savingInvoice}
              onClick={handleSaveInvoiceSettings}
            >
              {savingInvoice ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : "Save Invoice Settings"}
            </button>
          </div>
        </div>
      </div>

      {/* ── Gym Branding ─────────────────────────────────────────────── */}
      <div className="gym-card" style={{ gridColumn: "1 / -1" }}>
        <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>Gym Branding</h3>
        <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: 20 }}>Customize your gym logo, colors, and subdomain</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>

          {/* Logo Upload */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <label className="form-label">Gym Logo</label>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 56, height: 56, borderRadius: 10, border: "1px solid var(--border-color)", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                {branding.logoUrl ? (
                  <img src={branding.logoUrl} alt="logo" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                ) : (
                  <Image size={24} style={{ color: "var(--text-muted)" }} />
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <input ref={fileInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleLogoUpload} />
                <button
                  className="btn-blue-outline"
                  style={{ padding: "6px 14px", fontSize: "0.8rem" }}
                  disabled={uploadingLogo}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {uploadingLogo ? <><Loader size={14} style={{ animation: "spin 1s linear infinite" }} /> Uploading...</> : "Upload Logo"}
                </button>
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>PNG or JPG, max 2MB</span>
              </div>
            </div>
          </div>

          {/* Gym Name */}
          <div>
            <label className="form-label">Gym Name</label>
            <input
              type="text"
              value={brandingForm.gymName}
              onChange={e => setBrandingForm({ ...brandingForm, gymName: e.target.value })}
              placeholder="e.g. Fit Zone Gym"
              className="form-input"
            />
          </div>

          {/* Tagline */}
          <div>
            <label className="form-label">Tagline (Optional)</label>
            <input
              type="text"
              value={brandingForm.tagline}
              onChange={e => setBrandingForm({ ...brandingForm, tagline: e.target.value })}
              placeholder="e.g. Train Hard, Live Strong"
              className="form-input"
            />
          </div>

          {/* Subdomain */}
          <div>
            <label className="form-label">Subdomain</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                type="text"
                value={brandingForm.subdomain}
                onChange={e => { setBrandingForm({ ...brandingForm, subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") }); setSubdomainStatus(null); }}
                placeholder="e.g. fitzone"
                className="form-input"
                style={{ flex: 1 }}
              />
              <button
                className="btn-blue-outline"
                style={{ padding: "0 14px", fontSize: "0.8rem", whiteSpace: "nowrap", flexShrink: 0 }}
                disabled={checkingSubdomain || !brandingForm.subdomain.trim()}
                onClick={handleCheckSubdomain}
              >
                {checkingSubdomain ? <Loader size={14} style={{ animation: "spin 1s linear infinite" }} /> : "Check"}
              </button>
            </div>
            {subdomainStatus === "available" && <p style={{ fontSize: "0.8rem", color: "#16a34a", marginTop: 4 }}>Available</p>}
            {subdomainStatus === "taken" && <p style={{ fontSize: "0.8rem", color: "#dc2626", marginTop: 4 }}>Already taken</p>}
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 4 }}>{brandingForm.subdomain ? `${brandingForm.subdomain}.GymInvite.com` : "yourname.GymInvite.com"}</p>
          </div>

          {/* Primary Color */}
          <div>
            <label className="form-label">Primary Color</label>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <input
                type="color"
                value={brandingForm.primaryColor}
                onChange={e => setBrandingForm({ ...brandingForm, primaryColor: e.target.value })}
                style={{ width: 40, height: 40, padding: 2, border: "1px solid var(--border-color)", borderRadius: 8, cursor: "pointer", background: "var(--bg-secondary)" }}
              />
              <input
                type="text"
                value={brandingForm.primaryColor}
                onChange={e => setBrandingForm({ ...brandingForm, primaryColor: e.target.value })}
                placeholder="#2563eb"
                className="form-input"
                style={{ flex: 1 }}
              />
            </div>
          </div>

          {/* Secondary Color */}
          <div>
            <label className="form-label">Secondary Color</label>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <input
                type="color"
                value={brandingForm.secondaryColor}
                onChange={e => setBrandingForm({ ...brandingForm, secondaryColor: e.target.value })}
                style={{ width: 40, height: 40, padding: 2, border: "1px solid var(--border-color)", borderRadius: 8, cursor: "pointer", background: "var(--bg-secondary)" }}
              />
              <input
                type="text"
                value={brandingForm.secondaryColor}
                onChange={e => setBrandingForm({ ...brandingForm, secondaryColor: e.target.value })}
                placeholder="#1d4ed8"
                className="form-input"
                style={{ flex: 1 }}
              />
            </div>
          </div>

          {/* Gym Code */}
          {branding.gymCode !== undefined && (
            <div>
              <label className="form-label">Gym Code (read-only)</label>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input
                  type="text"
                  value={branding.gymCode || "NOT_GENERATED"}
                  readOnly
                  className="form-input"
                  style={{ flex: 1, background: "var(--bg-secondary)", cursor: "default", color: branding.gymCode ? "var(--text-primary)" : "var(--text-muted)" }}
                />
                {branding.gymCode ? (
                  <button
                    className="btn-blue-outline"
                    style={{ padding: "0 14px", fontSize: "0.8rem", flexShrink: 0 }}
                    onClick={handleCopyCode}
                  >
                    {copiedCode ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                ) : (
                  <button
                    className="btn-blue"
                    style={{ padding: "0 14px", fontSize: "0.8rem", flexShrink: 0 }}
                    onClick={async () => {
                      try {
                        setSavingBranding(true);
                        const reqBody = { ...brandingForm, generateGymCode: true };
                        const updated = await updateOwnerBrandingApi(reqBody);
                        dispatch(setGymBranding(updated.data || updated));
                        dispatch(showSnackbar({ message: "Gym Code generated successfully", type: "success" }));
                      } catch (error) {
                        dispatch(showSnackbar({ message: error.response?.data?.message || "Failed to generate Gym Code", type: "error" }));
                      } finally {
                        setSavingBranding(false);
                      }
                    }}
                    disabled={savingBranding}
                  >
                    Generate Code
                  </button>
                )}
              </div>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 4 }}>Members can use this code to find your gym</p>
            </div>
          )}

        </div>

        <button
          className="btn-blue"
          style={{ marginTop: 20, justifyContent: "center" }}
          disabled={savingBranding}
          onClick={handleSaveBranding}
        >
          {savingBranding ? <><Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> Saving...</> : "Save Branding"}
        </button>
      </div>

      <UpgradePlanModal />

      {/* Device Add/Edit Modal */}
      {showDeviceModal && (
        <div style={overlayStyle}>
          <div className="gym-card" style={{ maxWidth: 480, width: "100%", padding: "28px", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>{editingDevice ? "Edit Device" : "Add Biometric Device"}</h3>
              <button onClick={() => setShowDeviceModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={20} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label className="form-label">How does this device connect? *</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {CONNECTION_METHODS.map((m) => {
                    const active = deviceForm.connectionMode === m.mode;
                    const Icon = m.icon;
                    return (
                      <button key={m.mode} type="button" onClick={() => setDeviceForm({ ...deviceForm, connectionMode: m.mode })}
                        style={{ textAlign: "left", padding: "10px 12px", borderRadius: 8, cursor: "pointer", border: active ? "2px solid var(--primary)" : "1px solid var(--border-color)", background: active ? "rgba(37,99,235,0.06)" : "var(--bg-secondary)", color: "var(--text-primary)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 700, fontSize: "0.82rem" }}><Icon size={14} /> {m.title}</div>
                        <div style={{ fontSize: "0.68rem", color: "var(--primary)", fontWeight: 600, marginTop: 2 }}>{m.badge}</div>
                      </button>
                    );
                  })}
                </div>
                <p style={{ fontSize: "0.76rem", color: "var(--text-secondary)", margin: "6px 0 0" }}>{CONNECTION_METHODS.find((m) => m.mode === deviceForm.connectionMode)?.desc}</p>
              </div>
              <SetupGuide mode={deviceForm.connectionMode} deviceKey={editingDevice?.deviceKey} />
              {!editingDevice && deviceForm.connectionMode === "adms" && discovered.length > 0 && (
                <div>
                  <label className="form-label">Detected devices (reached our cloud, not yet added)</label>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {discovered.map((d) => (
                      <button key={d.serialNumber} type="button" className="btn-blue-outline" style={{ fontSize: "0.75rem", padding: "4px 10px" }} onClick={() => setDeviceForm({ ...deviceForm, serialNumber: d.serialNumber })}>
                        {d.serialNumber}{d.ip ? ` · ${d.ip}` : ""}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <label className="form-label">Device Name *</label>
                <input type="text" value={deviceForm.name} onChange={e => setDeviceForm({ ...deviceForm, name: e.target.value })} placeholder="e.g. Main Entrance" className="form-input" />
              </div>
              <div>
                <label className="form-label">Serial Number *</label>
                <input type="text" value={deviceForm.serialNumber} onChange={e => setDeviceForm({ ...deviceForm, serialNumber: e.target.value })} placeholder="e.g. ZK-12345" className="form-input" />
              </div>
              <div>
                <label className="form-label">Provider</label>
                <select value={deviceForm.provider} onChange={e => setDeviceForm({ ...deviceForm, provider: e.target.value })} className="form-input">
                  <option value="zkteco">ZKTeco</option>
                  <option value="essl">eSSL</option>
                  <option value="realtime">Realtime</option>
                  <option value="hikvision">Hikvision</option>
                  <option value="suprema">Suprema</option>
                  <option value="matrix">Matrix</option>
                  <option value="custom">Custom</option>
                  <option value="mock">Mock</option>
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10 }}>
                <div>
                  <label className="form-label">{deviceForm.connectionMode === "direct" || deviceForm.connectionMode === "agent" ? "IP Address *" : "IP Address (Optional)"}</label>
                  <input type="text" value={deviceForm.ipAddress} onChange={e => setDeviceForm({ ...deviceForm, ipAddress: e.target.value })} placeholder="192.168.1.201" className="form-input" />
                </div>
                <div>
                  <label className="form-label">Port</label>
                  <input type="number" value={deviceForm.port} onChange={e => setDeviceForm({ ...deviceForm, port: e.target.value })} placeholder="4370" className="form-input" />
                </div>
              </div>
              <div>
                <label className="form-label">Device timezone</label>
                <select value={deviceForm.timezoneOffsetMinutes} onChange={e => setDeviceForm({ ...deviceForm, timezoneOffsetMinutes: e.target.value })} className="form-input">
                  <option value="330">India (UTC+5:30)</option>
                  <option value="240">Dubai (UTC+4)</option>
                  <option value="0">UK / UTC</option>
                  <option value="480">Singapore / China (UTC+8)</option>
                  <option value="600">Australia East (UTC+10)</option>
                  <option value="-300">US Eastern (UTC-5)</option>
                  <option value="-480">US Pacific (UTC-8)</option>
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <label className="form-label">Comm Key</label>
                  <input type="text" value={deviceForm.commPassword} onChange={e => setDeviceForm({ ...deviceForm, commPassword: e.target.value })} placeholder={editingDevice?.hasCommPassword ? "Leave blank to keep" : "0"} className="form-input" />
                </div>
                <div>
                  <label className="form-label">Machine Device ID</label>
                  <input type="number" value={deviceForm.machineDeviceId} onChange={e => setDeviceForm({ ...deviceForm, machineDeviceId: e.target.value })} placeholder="1" className="form-input" />
                </div>
              </div>
              {deviceFormError && <div style={{ padding: "8px 12px", borderRadius: 8, background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626", fontSize: "0.82rem" }}>{deviceFormError}</div>}
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button className="btn-blue" style={{ flex: 1, justifyContent: "center" }} disabled={savingDevice} onClick={handleSaveDevice}>
                  {savingDevice ? <Loader size={15} style={{ animation: "spin 1s linear infinite" }} /> : (editingDevice ? "Update Device" : "Save Device")}
                </button>
                <button className="btn-blue-outline" style={{ flex: 1, justifyContent: "center" }} onClick={() => setShowDeviceModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Machine Users Modal */}
      {machineUsersModal && (
        <div style={overlayStyle} onClick={e => { if (e.target === e.currentTarget) setMachineUsersModal(null); }}>
          <div className="gym-card" style={{ maxWidth: 640, width: "100%", padding: "24px", maxHeight: "85vh", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, margin: 0 }}>Machine Users — {machineUsersModal.deviceName}</h3>
                {machineUsersDeviceId && !machineUsersModal.loading && <button className="btn-blue-outline" style={{ fontSize: "0.72rem", padding: "3px 8px", marginTop: 6 }} onClick={async () => { try { await requestMachineUsersApi(machineUsersDeviceId); dispatch(showSnackbar({ message: "User list requested from the device. Reopen in a minute.", type: "success" })); } catch (e: any) { dispatch(showSnackbar({ message: e?.response?.data?.message || "Failed", type: "error" })); } }}>Refresh users from device</button>}
                {!machineUsersModal.loading && !machineUsersModal.error && <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", margin: "4px 0 0" }}>Total: {machineUsersModal.total}</p>}
              </div>
              <button onClick={() => setMachineUsersModal(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={20} /></button>
            </div>
            {machineUsersModal.loading ? (
              <div style={{ display: "flex", justifyContent: "center", padding: 32 }}><Loader size={24} style={{ animation: "spin 1s linear infinite", color: "var(--primary)" }} /></div>
            ) : machineUsersModal.error ? (
              <div style={{ padding: 14, borderRadius: 8, background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626", fontSize: "0.85rem" }}>{machineUsersModal.error}</div>
            ) : machineUsersModal.users.length === 0 ? (
              <div style={{ textAlign: "center", padding: 28, color: "var(--text-muted)", fontSize: "0.9rem" }}>No users found on this machine.</div>
            ) : (
              <div style={{ overflowY: "auto", border: "1px solid var(--border-color)", borderRadius: 8 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                  <thead>
                    <tr style={{ background: "var(--bg-secondary)", borderBottom: "1px solid var(--border-color)" }}>
                      {["UID", "Device User ID", "Machine Name", "Linked Member"].map(h => <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontWeight: 700 }}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {machineUsersModal.users.map((u: any, i: number) => (
                      <tr key={i} style={{ borderBottom: "1px solid var(--border-color)" }}>
                        <td style={{ padding: "9px 12px" }}>{u.uid}</td>
                        <td style={{ padding: "9px 12px", fontWeight: 700 }}>{u.deviceUserId}</td>
                        <td style={{ padding: "9px 12px" }}>{u.machineName || "—"}</td>
                        <td style={{ padding: "9px 12px" }}>
                          {u.linkedMember ? <span style={{ color: "#16a34a", fontWeight: 600 }}>{u.linkedMember.fullName || u.linkedMember.email || "Linked"}</span> : <span style={{ color: "var(--text-muted)" }}>Unlinked</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPanel;
