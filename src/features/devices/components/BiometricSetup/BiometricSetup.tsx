import React, { useEffect, useState } from "react";
import { Copy, Check, Cloud, Server, Globe, Webhook, Loader, Trash2 } from "lucide-react";
import {
  getConnectionInfoApi,
  listBridgeAgentsApi,
  createBridgeAgentApi,
  deleteBridgeAgentApi,
  type ConnectionInfo,
  type ConnectionMode,
  type BridgeAgentInfo,
} from "@/features/devices/biometricApi";

export const CONNECTION_METHODS: { mode: ConnectionMode; title: string; badge: string; icon: React.ElementType; desc: string }[] = [
  { mode: "adms", title: "Cloud Push (ADMS)", badge: "Recommended", icon: Cloud, desc: "ZKTeco, eSSL, Realtime and other ZK-firmware devices with a \"Cloud Server\" setting. No PC, no static IP, works on any internet." },
  { mode: "agent", title: "Bridge Agent", badge: "Any LAN device", icon: Server, desc: "Older devices without cloud settings. A small program on one gym PC reads the device over LAN and syncs to the cloud." },
  { mode: "direct", title: "Direct IP", badge: "Advanced", icon: Globe, desc: "Server connects to the device itself. Only works if the device has a public IP / port-forward / VPN." },
  { mode: "webhook", title: "Webhook / API", badge: "Other brands", icon: Webhook, desc: "Hikvision, Suprema, Matrix or vendor software that can send HTTP events. Punches are posted with a secret key." },
];

export const modeLabel = (m?: string) => CONNECTION_METHODS.find((c) => c.mode === m)?.title || "Cloud Push (ADMS)";

const mono: React.CSSProperties = { fontFamily: "monospace", background: "var(--bg-secondary)", padding: "2px 6px", borderRadius: 4, fontSize: "0.8rem", wordBreak: "break-all" };

export const CopyValue: React.FC<{ value: string }> = ({ value }) => {
  const [done, setDone] = useState(false);
  return (
    <span className="inline-flex items-center gap-1.5">
      <span style={mono}>{value}</span>
      <button className="[background:none] [border:none] cursor-pointer text-[color:var(--primary)] p-0"
        type="button"
        onClick={() => { navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1500); }}
        title="Copy"
      >
        {done ? <Check size={13} /> : <Copy size={13} />}
      </button>
    </span>
  );
};

/** Step-by-step device setup instructions for the chosen connection method, with this server's real addresses. */
export const SetupGuide: React.FC<{ mode: ConnectionMode; deviceKey?: string }> = ({ mode, deviceKey }) => {
  const [info, setInfo] = useState<ConnectionInfo | null>(null);
  useEffect(() => {
    getConnectionInfoApi().then((r) => setInfo(r.data)).catch(() => setInfo(null));
  }, []);

  const box: React.CSSProperties = { padding: "10px 12px", borderRadius: 8, background: "rgba(37,99,235,0.06)", border: "1px solid rgba(37,99,235,0.2)", fontSize: "0.8rem", lineHeight: 1.6, color: "var(--text-secondary)" };

  if (mode === "adms") {
    return (
      <div style={box}>
        <strong>On the device:</strong> Menu &rarr; Comm. &rarr; Cloud Server Setting (ADMS)
        <ol className="mt-1.5 mr-0 mb-0 ml-4.5 p-0">
          <li>Server address: {info ? <CopyValue value={info.adms.host} /> : "…"}</li>
          <li>Server port: {info ? <CopyValue value={String(info.adms.port)} /> : "…"}</li>
          <li>Enable Domain Name off if you typed an IP; keep HTTPS <em>off</em> (devices use plain HTTP).</li>
          <li>Save. The serial number appears below under <em>Detected devices</em> within a minute &mdash; click it to add.</li>
        </ol>
        {info && <div className="mt-1 text-[color:var(--text-muted)]">{info.adms.note}</div>}
      </div>
    );
  }
  if (mode === "agent") {
    return (
      <div style={box}>
        Enter the device's <strong>LAN IP</strong> (Menu &rarr; Comm. &rarr; Ethernet) and port 4370. Then create an agent key in
        <em> Bridge Agent</em> below and run the agent on any always-on PC in the gym (see <span style={mono}>bridge-agent/README.md</span>).
      </div>
    );
  }
  if (mode === "direct") {
    return (
      <div style={box}>
        The server must be able to open a connection to this IP and port. A private address like 192.168.x.x only works if the server is on the
        same network. For a cloud-hosted server choose <strong>Cloud Push</strong> or <strong>Bridge Agent</strong> instead.
      </div>
    );
  }
  return (
    <div style={box}>
      POST JSON <span style={mono}>{"{ deviceId, deviceUserId, timestamp }"}</span> to {info ? <CopyValue value={info.webhook.url} /> : "…"} with header{" "}
      <span style={mono}>{info?.webhook.header || "x-device-key"}</span>
      {deviceKey ? <>: <CopyValue value={deviceKey} /></> : ": (shown after you save the device)"}.
    </div>
  );
};

/** Create / list / remove Bridge Agent keys. The key is shown once at creation. */
export const BridgeAgentManager: React.FC = () => {
  const [agents, setAgents] = useState<BridgeAgentInfo[]>([]);
  const [name, setName] = useState("Gym PC");
  const [busy, setBusy] = useState(false);
  const [newKey, setNewKey] = useState<string | null>(null);
  const [info, setInfo] = useState<ConnectionInfo | null>(null);

  const load = () => listBridgeAgentsApi().then((r) => setAgents(r.data.agents || [])).catch(() => undefined);
  useEffect(() => {
    load();
    getConnectionInfoApi().then((r) => setInfo(r.data)).catch(() => undefined);
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
  }, []);

  const create = async () => {
    setBusy(true);
    try {
      const r = await createBridgeAgentApi(name.trim() || "Gym PC");
      setNewKey(r.data.key);
      load();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-4.5 pt-4 [border-top:1px_solid_var(--border-color)]">
      <h4 className="text-[0.95rem] font-bold m-0">Bridge Agent</h4>
      <p className="text-[0.8rem] text-[color:var(--text-secondary)] mt-1 mr-0 mb-2.5 ml-0">
        For LAN-only devices. Install the agent on one PC in the gym; it needs only outgoing internet.
      </p>

      {agents.map((a) => (
        <div className="flex items-center justify-between py-2 px-3 mb-1.5 [background:var(--bg-secondary)] rounded-lg [border:1px_solid_var(--border-color)] text-[0.85rem]" key={a.id}>
          <span>
            <strong>{a.name}</strong>{" "}
            <span className={`checkin-status ${a.online ? "status-active" : "status-inactive"}`}>{a.online ? "Online" : "Offline"}</span>
            <span className="text-[color:var(--text-muted)] text-[0.75rem] ml-2">
              {a.lastSeenAt ? `last seen ${new Date(a.lastSeenAt).toLocaleString()}` : "never connected"}{a.version ? ` · v${a.version}` : ""}
            </span>
          </span>
          <button className="btn-blue-outline py-1 px-2 [border-color:#ef4444] text-[#ef4444]" onClick={async () => { if (window.confirm(`Remove agent ${a.name}? It will stop syncing.`)) { await deleteBridgeAgentApi(a.id); load(); } }}>
            <Trash2 size={12} />
          </button>
        </div>
      ))}

      <div className="flex gap-2 mt-2 flex-wrap">
        <input className="form-input max-w-[220px]" value={name} onChange={(e) => setName(e.target.value)} placeholder="Agent name" />
        <button className="btn-blue-outline py-1.5 px-3 text-[0.8rem]" disabled={busy} onClick={create}>
          {busy ? <Loader size={13} style={{ animation: "spin 1s linear infinite" }} /> : "Create agent key"}
        </button>
      </div>

      {newKey && (
        <div className="mt-2.5 py-2.5 px-3 rounded-lg [background:rgba(245,158,11,0.1)] [border:1px_solid_rgba(245,158,11,0.4)] text-[0.8rem] leading-[1.6]">
          <strong>Copy this key now &mdash; it will not be shown again.</strong>
          <div><CopyValue value={newKey} /></div>
          <div className="mt-1.5">
            Put in the agent's <span style={mono}>config.json</span>:{" "}
            <span style={mono}>{`{ "SERVER_URL": "${info?.bridge.apiBase.replace(/\/bridge\/agent$/, "") || "https://your-api/api"}", "AGENT_KEY": "${newKey}" }`}</span>
          </div>
          <button className="btn-blue-outline mt-2 py-1 px-2.5 text-[0.75rem]" onClick={() => setNewKey(null)}>I've saved it</button>
        </div>
      )}
    </div>
  );
};
