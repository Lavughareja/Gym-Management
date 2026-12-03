import React, { useEffect, useState, useRef } from "react";
import { Plus, X, Laptop, ShieldCheck, Wifi, MapPin, Loader, Image, Copy, Check, RefreshCw, Users, Pencil, Plug, Lock } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import {
  fetchDevicesAction,
  addDeviceAction,
  updateDeviceAction,
  deleteDeviceAction,
  testDeviceConnectionAction,
  syncDeviceLogsAction,
  syncAllDevicesAction,
} from "@/features/devices/deviceActions";
import { getMachineUsersApi, getDiscoveredDevicesApi, requestMachineUsersApi, type ConnectionMode } from "@/features/devices/biometricApi";
import { CONNECTION_METHODS, SetupGuide, BridgeAgentManager, modeLabel } from "@/features/devices/components/BiometricSetup/BiometricSetup";
import { getGymInvoiceSettingsApi, updateGymInvoiceSettingsApi } from "@/features/payments/invoiceApi";
import { getOwnerBrandingApi, updateOwnerBrandingApi, uploadOwnerLogoApi, checkSubdomainApi } from "@/features/branding/whiteLabelApi";
import { setGymBranding } from "@/features/branding/whiteLabelSlice";
import { showSnackbar } from "@/components/GlobalSnackbar/snackbarSlice";
import { upgradeOrderApi, verifyUpgradeApi } from "@/features/payments/paymentApi";
import { SUBSCRIPTION_PLANS, formatPlanPrice, planName, FEATURE_INFO, FEATURE_MIN_PLAN, CORE_FEATURES, type Feature } from "@/config/plans";
import UpgradePrompt from "@/components/UpgradePrompt/UpgradePrompt";
import { loadRazorpay } from "@/features/payments/utils/razorpay";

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

  // Gym plan: which sections are unlocked
  const subscription = useAppSelector((state) => state.subscription);
  const hasFeature = (f: Feature) => !subscription.loaded || subscription.features.includes(f);
  const hasBiometric = hasFeature("biometric");
  const hasBranding = hasFeature("branding");

  useEffect(() => {
    fetchInvoiceSettings();
    fetchBranding();
  }, [dispatch]);

  // Load devices only once the plan is known to include them (avoids a 403 on smaller plans)
  useEffect(() => {
    if (subscription.loaded && hasBiometric) dispatch(fetchDevicesAction());
  }, [dispatch, subscription.loaded, hasBiometric]);


  // "Upgrade" buttons on locked pages open Settings with ?upgrade=1
  const [searchParams, setSearchParams] = useSearchParams();
  const [showUpgradeModal, setShowUpgradeModal] = useState(() => searchParams.get("upgrade") === "1");
  useEffect(() => {
    if (searchParams.get("upgrade") === "1") setSearchParams({}, { replace: true });
  }, [searchParams, setSearchParams]);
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

  // Plans come from the shared config so the app and website always match
  const upgradePlans = SUBSCRIPTION_PLANS.map((p) => ({
    id: p.id,
    name: p.name,
    desc: p.tagline,
    price: formatPlanPrice(p.price),
    features: p.features,
    isPopular: !!p.popular,
    // A paid owner cannot re-buy the plan they are on; during the trial they can.
    isCurrent: !!user?.paymentStatus && subscription.plan === p.id,
  }));

  const renderUpgradePlanModal = () => {
    if (!showUpgradeModal) return null;
    return (
      <div style={overlayStyle}>
        <div className="[background:var(--bg-card)] rounded-2xl w-full max-w-[760px] relative max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="pt-7 pr-8 pb-5 pl-8 [border-bottom:1px_solid_var(--border-color)] sticky top-0 [background:white] z-1 rounded-[16px_16px_0_0]">
            <button className="absolute top-5 right-5 [background:none] [border:none] cursor-pointer p-1" onClick={() => setShowUpgradeModal(false)}>
              <X size={22} className="text-[color:var(--text-secondary)]" />
            </button>
            <h2 className="text-[1.5rem] font-bold text-[color:var(--text-primary)] m-0">Upgrade Your Plan</h2>
            <p className="text-[color:var(--text-secondary)] mt-1 mb-0">Simple, transparent pricing. No hidden fees.</p>
          </div>

          {/* Plans Grid */}
          <div className="grid [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-6 pr-8 pb-8 pl-8">
            {upgradePlans.map(p => (
              <div className="rounded-2xl p-6 relative flex flex-col" key={p.id} style={{ border: p.isPopular ? "2px solid var(--primary)" : "1px solid var(--border-color)", boxShadow: p.isPopular ? "0 8px 32px rgba(59,130,246,0.15)" : "0 1px 4px rgba(0,0,0,0.05)" }}>
                {p.isPopular && (
                  <div className="absolute -top-3.25 left-[50%] [transform:translateX(-50%)] [background:linear-gradient(90deg,var(--primary),#6366f1)] text-white py-0.75 px-3.5 rounded-[20px] text-[0.7rem] font-bold tracking-[0.08em] uppercase whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                <h3 className="text-[1.05rem] font-bold text-[color:var(--text-primary)] mb-1">{p.name}{p.isCurrent && <span className="ml-2 align-middle text-[0.68rem] font-semibold py-0.5 px-2 rounded-full [background:var(--bg-secondary)] text-[color:var(--text-secondary)]">Current</span>}</h3>
                <p className="text-[0.78rem] text-[color:var(--text-muted)] mb-4 min-h-[32px]">{p.desc}</p>

                <div className="mb-5">
                  <span className="text-[1.8rem] font-extrabold text-[color:var(--text-primary)]">{p.price}</span>
                  <span className="text-[color:var(--text-muted)] text-[0.85rem]">/year</span>
                </div>

                <ul className="[list-style:none] p-0 mt-0 mr-0 mb-5 ml-0 flex-1">
                  {p.features.map((feat, i) => (
                    <li className="flex items-start gap-2 mb-2.5 text-[0.82rem] text-[color:var(--text-secondary)]" key={i}>
                      <Check size={15} color="var(--primary)" style={{ flexShrink: 0, marginTop: 1 }} />
                      {feat}
                    </li>
                  ))}
                </ul>

                <button className="w-full py-2.5 px-0 rounded-[10px] [border:none] font-semibold text-[0.9rem] text-white [transition:opacity_0.2s] flex items-center justify-center gap-1.5"
                  onClick={() => handleUpgradePlan(p.id)}
                  disabled={upgrading || p.isCurrent}
                  style={{ cursor: upgrading || p.isCurrent ? "not-allowed" : "pointer", background: p.isPopular ? "var(--primary)" : "#0f172a", opacity: upgrading || p.isCurrent ? 0.6 : 1 }}
                >
                  {upgrading ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : p.isCurrent ? "Current Plan" : "Select Plan"}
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
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="page-title">Gym Settings</h2>
          <p className="page-subtitle">Manage devices and configurations for {gymName}</p>
        </div>
      </div>

      <div className="dashboard-grid">
        {user?.role === 'admin' && (
          <div className="gym-card [grid-column:1_/_-1] flex justify-between items-center">
            <div>
              <h3 className="text-[1.1rem] font-bold text-[color:var(--text-primary)]">Subscription Plan</h3>
              <p className="text-[0.85rem] text-[color:var(--text-secondary)] mt-1">
                Current Plan: <span className="font-semibold text-[color:var(--primary)]">{planName(subscription.plan)}{user.paymentStatus ? "" : " (Free Trial)"}</span>
                {user.planEndDate && ` (Expires on ${new Date(user.planEndDate).toLocaleDateString('en-GB')})`}
              </p>
              {subscription.loaded && (
                <ul className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 mb-0 p-0 [list-style:none] text-[0.8rem]">
                  {CORE_FEATURES.map((label) => (
                    <li key={label} className="flex items-center gap-1.5 text-[color:var(--text-secondary)]"><Check size={13} color="var(--primary)" />{label}</li>
                  ))}
                  {(Object.keys(FEATURE_INFO) as Feature[]).map((f) => (
                    <li key={f} className={`flex items-center gap-1.5 ${hasFeature(f) ? "text-[color:var(--text-secondary)]" : "text-[color:var(--text-muted)]"}`}
                      title={hasFeature(f) ? undefined : `Available on the ${planName(FEATURE_MIN_PLAN[f])} plan`}>
                      {hasFeature(f) ? <Check size={13} color="var(--primary)" /> : <Lock size={12} />}{FEATURE_INFO[f].label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button className="btn-blue" onClick={() => setShowUpgradeModal(true)}>
              Upgrade / Manage Plan
            </button>
          </div>
        )}
        {!hasBiometric ? <UpgradePrompt feature="biometric" canUpgrade={user?.role === "admin" || user?.role === "owner"} compact onUpgrade={() => setShowUpgradeModal(true)} /> : (
        <div className="gym-card [grid-column:1_/_-1]">
          <div className="flex justify-between items-center flex-wrap gap-2.5 mb-5">
            <div>
              <h3 className="text-[1.1rem] font-bold text-[color:var(--text-primary)]">Biometric Devices</h3>
              <p className="text-[0.85rem] text-[color:var(--text-secondary)] mt-1">Connected hardware for attendance</p>
            </div>
            <div className="flex gap-2">
              {devices.length > 0 && (
                <button className="btn-blue-outline py-1.5 px-3 text-[0.8rem] flex items-center gap-1.25" disabled={syncingAll} onClick={handleSyncAll}>
                  {syncingAll ? <Loader size={13} style={{ animation: "spin 1s linear infinite" }} /> : <RefreshCw size={13} />}
                  {syncingAll ? "Syncing..." : "Sync All Devices"}
                </button>
              )}
              <button className="btn-blue-outline py-1.5 px-3 text-[0.8rem] flex items-center gap-1.25" onClick={openAddModal}>
                <Plus size={13} /> Add Device
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center p-5"><Loader size={24} style={{ animation: "spin 1s linear infinite", color: "var(--primary)" }} /></div>
          ) : devices.length === 0 ? (
            <div className="text-center py-7.5 px-5 [border:1px_dashed_var(--border-color)] rounded-lg">
              <Laptop size={32} style={{ color: "var(--text-muted)", margin: "0 auto 12px" }} />
              <p className="text-[0.9rem] text-[color:var(--text-secondary)] mb-3">No devices configured</p>
              <button className="btn-blue my-0 mx-auto py-1.5 px-4 text-[0.8rem]" onClick={openAddModal}>Configure Now</button>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {devices.map((device: any) => {
                const dId = device._id || device.id;
                const act = deviceActionLoading[dId];
                const sr = syncLogResults[dId];
                return (
                  <div className="py-3.5 px-4 [background:var(--bg-secondary)] rounded-[10px] [border:1px_solid_var(--border-color)]" key={dId}>
                    <div className="flex items-center justify-between flex-wrap gap-2.5">
                      <div className="flex items-center gap-3">
                        <div className="w-[42px] h-[42px] rounded-lg [background:rgba(37,99,235,0.1)] flex items-center justify-center shrink-0">
                          <Laptop size={20} style={{ color: "var(--primary)" }} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[0.95rem] font-bold text-[color:var(--text-primary)]">{device.name}</span>
                            <span className={`checkin-status ${(device.status || "").toLowerCase() === "online" ? "status-active" : "status-inactive"}`}>{device.status || "Offline"}</span>
                            <span className="text-[0.7rem] py-0.5 px-1.75 rounded-sm [background:rgba(16,185,129,0.12)] text-[#047857] font-semibold">{modeLabel(device.connectionMode)}</span>
                            {device.hasCommPassword && <span className="text-[0.7rem] py-0.5 px-1.75 rounded-sm [background:rgba(79,70,229,0.1)] text-[color:var(--primary)] font-semibold">Comm Key</span>}
                          </div>
                          <div className="text-[0.75rem] text-[color:var(--text-muted)] mt-0.75">
                            {device.provider} · SN: {device.serialNumber}
                            {device.ipAddress && device.connectionMode !== "adms" ? ` · ${device.ipAddress}:${device.port || 4370}` : ""}
                            {device.machineDeviceId != null ? ` · Machine ID: ${device.machineDeviceId}` : ""}
                          </div>
                          {(device.lastSyncAt || device.lastPing) && (
                            <div className="text-[0.72rem] text-[color:var(--text-muted)] mt-0.5">
                              {device.lastSyncAt ? `Last Sync: ${new Date(device.lastSyncAt).toLocaleString()}` : ""}
                              {device.lastSyncAt && device.lastPing ? " · " : ""}
                              {device.lastPing ? `Last Ping: ${new Date(device.lastPing).toLocaleString()}` : ""}
                              {device.lastPunchAt ? ` · Last Punch: ${new Date(device.lastPunchAt).toLocaleString()}` : ""}
                              {device.pendingCommands > 0 ? ` · ${device.pendingCommands} pending to device` : ""}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <button className="btn-blue-outline text-[0.75rem] py-1.25 px-2.25 flex items-center gap-1" disabled={!!act} onClick={() => handleTestConn(dId)}>
                          {act === "test" ? <Loader size={12} style={{ animation: "spin 1s linear infinite" }} /> : <Plug size={12} />} Test Connection
                        </button>
                        <button className="btn-blue-outline text-[0.75rem] py-1.25 px-2.25 flex items-center gap-1" disabled={!!act} onClick={() => handleSyncLogs(dId)}>
                          {act === "sync" ? <Loader size={12} style={{ animation: "spin 1s linear infinite" }} /> : <RefreshCw size={12} />} Sync Logs
                        </button>
                        <button className="btn-blue-outline text-[0.75rem] py-1.25 px-2.25 flex items-center gap-1" onClick={() => handleMachineUsers(device)}>
                          <Users size={12} /> Machine Users
                        </button>
                        <button className="btn-blue-outline text-[0.75rem] py-1.25 px-2.25 flex items-center gap-1" onClick={() => openEditModal(device)}>
                          <Pencil size={12} /> Edit
                        </button>
                        <button className="btn-blue-outline text-[0.75rem] py-1.25 px-2.25 [border-color:#ef4444] text-[#ef4444]" onClick={() => { if (window.confirm(`Remove ${device.name}?`)) dispatch(deleteDeviceAction(dId)); }}>
                          Remove
                        </button>
                      </div>
                    </div>
                    {sr && (
                      <div className="mt-2 py-1.75 px-2.5 rounded-md [background:rgba(16,185,129,0.08)] [border:1px_solid_rgba(16,185,129,0.25)] text-[0.78rem]">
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
        )}

        <div className="gym-card">
          <h3 className="text-[1.1rem] font-bold text-[color:var(--text-primary)] mb-5">Preferences</h3>
          <div className="flex flex-col gap-5">
            {[
              { icon: ShieldCheck, title: "Access Control", desc: "Require biometric scan for gym entry", active: true },
              { icon: Wifi, title: "Offline Sync", desc: "Sync attendance when device reconnects", active: true },
              { icon: MapPin, title: "Location Tracking", desc: "Log branch location for staff check-ins", active: false }
            ].map((setting, i) => (
              <div className="flex items-center justify-between" key={i}>
                <div className="flex items-start gap-3">
                  <setting.icon size={18} style={{ color: "var(--text-muted)", marginTop: 2 }} />
                  <div>
                    <div className="text-[0.95rem] font-semibold text-[color:var(--text-primary)]">{setting.title}</div>
                    <div className="text-[0.75rem] text-[color:var(--text-secondary)] mt-0.5">{setting.desc}</div>
                  </div>
                </div>
                <label className="switch [transform:scale(0.8)] m-0">
                  <input type="checkbox" defaultChecked={setting.active} />
                  <span className="slider" />
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="gym-card">
          <h3 className="text-[1.1rem] font-bold text-[color:var(--text-primary)] mb-5">Invoice Details</h3>
          <div className="flex flex-col gap-3.5">
            <div>
              <label className="form-label">Gym Address</label>
              <textarea 
                value={invoiceSettings.address} 
                onChange={e => setInvoiceSettings({ ...invoiceSettings, address: e.target.value })} 
                placeholder="Enter gym's physical address" 
                className="form-input [resize:vertical] min-h-[60px]" 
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
                className="form-input [resize:vertical] min-h-[60px]" 
              />
            </div>
            <button 
              className="btn-blue mt-2 justify-center"
              disabled={savingInvoice}
              onClick={handleSaveInvoiceSettings}
            >
              {savingInvoice ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : "Save Invoice Settings"}
            </button>
          </div>
        </div>
      </div>

      {/* ── Gym Branding ─────────────────────────────────────────────── */}
      {!hasBranding ? <div className="dashboard-grid mt-6"><UpgradePrompt feature="branding" canUpgrade={user?.role === "admin" || user?.role === "owner"} compact onUpgrade={() => setShowUpgradeModal(true)} /></div> : (
      <div className="gym-card [grid-column:1_/_-1]">
        <h3 className="text-[1.1rem] font-bold text-[color:var(--text-primary)] mb-1">Gym Branding</h3>
        <p className="text-[0.85rem] text-[color:var(--text-secondary)] mb-5">Customize your gym logo, colors, and subdomain</p>

        <div className="grid [grid-template-columns:repeat(auto-fill,minmax(280px,1fr))] gap-4">

          {/* Logo Upload */}
          <div className="flex flex-col gap-2">
            <label className="form-label">Gym Logo</label>
            <div className="flex items-center gap-3">
              <div className="w-[56px] h-[56px] rounded-[10px] [border:1px_solid_var(--border-color)] [background:var(--bg-secondary)] flex items-center justify-center overflow-hidden shrink-0">
                {branding.logoUrl ? (
                  <img className="w-full h-full object-contain" src={branding.logoUrl} alt="logo" />
                ) : (
                  <Image size={24} style={{ color: "var(--text-muted)" }} />
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <input className="hidden" ref={fileInputRef} type="file" accept="image/*" onChange={handleLogoUpload} />
                <button
                  className="btn-blue-outline py-1.5 px-3.5 text-[0.8rem]"
                  disabled={uploadingLogo}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {uploadingLogo ? <><Loader size={14} style={{ animation: "spin 1s linear infinite" }} /> Uploading...</> : "Upload Logo"}
                </button>
                <span className="text-[0.75rem] text-[color:var(--text-muted)]">PNG or JPG, max 2MB</span>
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
            <div className="flex gap-2">
              <input
                type="text"
                value={brandingForm.subdomain}
                onChange={e => { setBrandingForm({ ...brandingForm, subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") }); setSubdomainStatus(null); }}
                placeholder="e.g. fitzone"
                className="form-input flex-1"
              />
              <button
                className="btn-blue-outline py-0 px-3.5 text-[0.8rem] whitespace-nowrap shrink-0"
                disabled={checkingSubdomain || !brandingForm.subdomain.trim()}
                onClick={handleCheckSubdomain}
              >
                {checkingSubdomain ? <Loader size={14} style={{ animation: "spin 1s linear infinite" }} /> : "Check"}
              </button>
            </div>
            {subdomainStatus === "available" && <p className="text-[0.8rem] text-[#16a34a] mt-1">Available</p>}
            {subdomainStatus === "taken" && <p className="text-[0.8rem] text-[#dc2626] mt-1">Already taken</p>}
            <p className="text-[0.75rem] text-[color:var(--text-muted)] mt-1">{brandingForm.subdomain ? `${brandingForm.subdomain}.GymInvite.com` : "yourname.GymInvite.com"}</p>
          </div>

          {/* Primary Color */}
          <div>
            <label className="form-label">Primary Color</label>
            <div className="flex items-center gap-2.5">
              <input className="w-[40px] h-[40px] p-0.5 [border:1px_solid_var(--border-color)] rounded-lg cursor-pointer [background:var(--bg-secondary)]"
                type="color"
                value={brandingForm.primaryColor}
                onChange={e => setBrandingForm({ ...brandingForm, primaryColor: e.target.value })}
              />
              <input
                type="text"
                value={brandingForm.primaryColor}
                onChange={e => setBrandingForm({ ...brandingForm, primaryColor: e.target.value })}
                placeholder="#2563eb"
                className="form-input flex-1"
              />
            </div>
          </div>

          {/* Secondary Color */}
          <div>
            <label className="form-label">Secondary Color</label>
            <div className="flex items-center gap-2.5">
              <input className="w-[40px] h-[40px] p-0.5 [border:1px_solid_var(--border-color)] rounded-lg cursor-pointer [background:var(--bg-secondary)]"
                type="color"
                value={brandingForm.secondaryColor}
                onChange={e => setBrandingForm({ ...brandingForm, secondaryColor: e.target.value })}
              />
              <input
                type="text"
                value={brandingForm.secondaryColor}
                onChange={e => setBrandingForm({ ...brandingForm, secondaryColor: e.target.value })}
                placeholder="#1d4ed8"
                className="form-input flex-1"
              />
            </div>
          </div>

          {/* Gym Code */}
          {branding.gymCode !== undefined && (
            <div>
              <label className="form-label">Gym Code (read-only)</label>
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  value={branding.gymCode || "NOT_GENERATED"}
                  readOnly
                  className="form-input flex-1 [background:var(--bg-secondary)] cursor-default"
                  style={{ color: branding.gymCode ? "var(--text-primary)" : "var(--text-muted)" }}
                />
                {branding.gymCode ? (
                  <button
                    className="btn-blue-outline py-0 px-3.5 text-[0.8rem] shrink-0"
                    onClick={handleCopyCode}
                  >
                    {copiedCode ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                ) : (
                  <button
                    className="btn-blue py-0 px-3.5 text-[0.8rem] shrink-0"
                    onClick={async () => {
                      try {
                        setSavingBranding(true);
                        const reqBody = { ...brandingForm, generateGymCode: true };
                        const updated = await updateOwnerBrandingApi(reqBody);
                        dispatch(setGymBranding(updated.data || updated));
                        dispatch(showSnackbar({ message: "Gym Code generated successfully", type: "success" }));
                      } catch (error: any) {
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
              <p className="text-[0.75rem] text-[color:var(--text-muted)] mt-1">Members can use this code to find your gym</p>
            </div>
          )}

        </div>

        <button
          className="btn-blue mt-5 justify-center"
          disabled={savingBranding}
          onClick={handleSaveBranding}
        >
          {savingBranding ? <><Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> Saving...</> : "Save Branding"}
        </button>
      </div>
      )}

      {renderUpgradePlanModal()}

      {/* Device Add/Edit Modal */}
      {showDeviceModal && (
        <div style={overlayStyle}>
          <div className="gym-card max-w-[480px] w-full p-7 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-[1.1rem] font-bold">{editingDevice ? "Edit Device" : "Add Biometric Device"}</h3>
              <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={() => setShowDeviceModal(false)}><X size={20} /></button>
            </div>
            <div className="flex flex-col gap-3.5">
              <div>
                <label className="form-label">How does this device connect? *</label>
                <div className="grid [grid-template-columns:1fr_1fr] gap-2">
                  {CONNECTION_METHODS.map((m) => {
                    const active = deviceForm.connectionMode === m.mode;
                    const Icon = m.icon;
                    return (
                      <button className="text-left py-2.5 px-3 rounded-lg cursor-pointer text-[color:var(--text-primary)]" key={m.mode} type="button" onClick={() => setDeviceForm({ ...deviceForm, connectionMode: m.mode })}
                        style={{ border: active ? "2px solid var(--primary)" : "1px solid var(--border-color)", background: active ? "rgba(37,99,235,0.06)" : "var(--bg-secondary)" }}>
                        <div className="flex items-center gap-1.5 font-bold text-[0.82rem]"><Icon size={14} /> {m.title}</div>
                        <div className="text-[0.68rem] text-[color:var(--primary)] font-semibold mt-0.5">{m.badge}</div>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[0.76rem] text-[color:var(--text-secondary)] mt-1.5 mr-0 mb-0 ml-0">{CONNECTION_METHODS.find((m) => m.mode === deviceForm.connectionMode)?.desc}</p>
              </div>
              <SetupGuide mode={deviceForm.connectionMode} deviceKey={editingDevice?.deviceKey} />
              {!editingDevice && deviceForm.connectionMode === "adms" && discovered.length > 0 && (
                <div>
                  <label className="form-label">Detected devices (reached our cloud, not yet added)</label>
                  <div className="flex gap-1.5 flex-wrap">
                    {discovered.map((d) => (
                      <button key={d.serialNumber} type="button" className="btn-blue-outline text-[0.75rem] py-1 px-2.5" onClick={() => setDeviceForm({ ...deviceForm, serialNumber: d.serialNumber })}>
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
              <div className="grid [grid-template-columns:2fr_1fr] gap-2.5">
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
              <div className="grid [grid-template-columns:1fr_1fr] gap-2.5">
                <div>
                  <label className="form-label">Comm Key</label>
                  <input type="text" value={deviceForm.commPassword} onChange={e => setDeviceForm({ ...deviceForm, commPassword: e.target.value })} placeholder={editingDevice?.hasCommPassword ? "Leave blank to keep" : "0"} className="form-input" />
                </div>
                <div>
                  <label className="form-label">Machine Device ID</label>
                  <input type="number" value={deviceForm.machineDeviceId} onChange={e => setDeviceForm({ ...deviceForm, machineDeviceId: e.target.value })} placeholder="1" className="form-input" />
                </div>
              </div>
              {deviceFormError && <div className="py-2 px-3 rounded-lg [background:color-mix(in_srgb,#ef4444_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#ef4444_28%,transparent)] text-[#dc2626] text-[0.82rem]">{deviceFormError}</div>}
              <div className="flex gap-2.5 mt-1">
                <button className="btn-blue flex-1 justify-center" disabled={savingDevice} onClick={handleSaveDevice}>
                  {savingDevice ? <Loader size={15} style={{ animation: "spin 1s linear infinite" }} /> : (editingDevice ? "Update Device" : "Save Device")}
                </button>
                <button className="btn-blue-outline flex-1 justify-center" onClick={() => setShowDeviceModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Machine Users Modal */}
      {machineUsersModal && (
        <div style={overlayStyle} onClick={e => { if (e.target === e.currentTarget) setMachineUsersModal(null); }}>
          <div className="gym-card max-w-[640px] w-full p-6 max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-[1.1rem] font-bold m-0">Machine Users — {machineUsersModal.deviceName}</h3>
                {machineUsersDeviceId && !machineUsersModal.loading && <button className="btn-blue-outline text-[0.72rem] py-0.75 px-2 mt-1.5" onClick={async () => { try { await requestMachineUsersApi(machineUsersDeviceId); dispatch(showSnackbar({ message: "User list requested from the device. Reopen in a minute.", type: "success" })); } catch (e: any) { dispatch(showSnackbar({ message: e?.response?.data?.message || "Failed", type: "error" })); } }}>Refresh users from device</button>}
                {!machineUsersModal.loading && !machineUsersModal.error && <p className="text-[0.82rem] text-[color:var(--text-secondary)] mt-1 mr-0 mb-0 ml-0">Total: {machineUsersModal.total}</p>}
              </div>
              <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={() => setMachineUsersModal(null)}><X size={20} /></button>
            </div>
            {machineUsersModal.loading ? (
              <div className="flex justify-center p-8"><Loader size={24} style={{ animation: "spin 1s linear infinite", color: "var(--primary)" }} /></div>
            ) : machineUsersModal.error ? (
              <div className="p-3.5 rounded-lg [background:color-mix(in_srgb,#ef4444_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#ef4444_28%,transparent)] text-[#dc2626] text-[0.85rem]">{machineUsersModal.error}</div>
            ) : machineUsersModal.users.length === 0 ? (
              <div className="text-center p-7 text-[color:var(--text-muted)] text-[0.9rem]">No users found on this machine.</div>
            ) : (
              <div className="overflow-y-auto [border:1px_solid_var(--border-color)] rounded-lg">
                <table className="w-full [border-collapse:collapse] text-[0.85rem]">
                  <thead>
                    <tr className="[background:var(--bg-secondary)] [border-bottom:1px_solid_var(--border-color)]">
                      {["UID", "Device User ID", "Machine Name", "Linked Member"].map(h => <th className="py-2.5 px-3 text-left font-bold" key={h}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {machineUsersModal.users.map((u: any, i: number) => (
                      <tr className="[border-bottom:1px_solid_var(--border-color)]" key={i}>
                        <td className="py-2.25 px-3">{u.uid}</td>
                        <td className="py-2.25 px-3 font-bold">{u.deviceUserId}</td>
                        <td className="py-2.25 px-3">{u.machineName || "—"}</td>
                        <td className="py-2.25 px-3">
                          {u.linkedMember ? <span className="text-[#16a34a] font-semibold">{u.linkedMember.fullName || u.linkedMember.email || "Linked"}</span> : <span className="text-[color:var(--text-muted)]">Unlinked</span>}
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
