import { AxiosInstance } from "../../axios/axiosInstance";
import { apiRoutes } from "../../utils/ApiRoutes";

export type DeviceProvider =
  | "zkteco"
  | "essl"
  | "realtime"
  | "hikvision"
  | "suprema"
  | "matrix"
  | "custom"
  | "mock";

export type ConnectionMode = "adms" | "agent" | "direct" | "webhook";

export interface BiometricDevice {
  _id: string;
  id?: string;
  name: string;
  deviceId?: string;
  serialNumber: string;
  machineDeviceId?: number;
  provider: DeviceProvider | string;
  ipAddress?: string;
  port?: number;
  hasCommPassword?: boolean;
  status?: string;
  lastPing?: string;
  lastSyncAt?: string;
  lastPunchAt?: string | null;
  connectionMode?: ConnectionMode;
  timezoneOffsetMinutes?: number;
  deviceKey?: string;
  pendingCommands?: number;
}

export interface DevicePayload {
  name: string;
  serialNumber: string;
  provider: DeviceProvider | string;
  ipAddress?: string;
  port?: number;
  commPassword?: string;
  machineDeviceId?: number;
  connectionMode?: ConnectionMode;
  timezoneOffsetMinutes?: number;
}

export interface ConnectionInfo {
  adms: { host: string; port: number; path: string; note: string };
  webhook: { url: string; header: string };
  bridge: { apiBase: string };
}

export interface BridgeAgentInfo {
  id: string;
  name: string;
  version?: string | null;
  lastSeenAt?: string | null;
  online: boolean;
}

export interface MachineUser {
  uid: number | string;
  deviceUserId: number | string;
  machineName: string;
  linkedMember?: {
    _id?: string;
    id?: string;
    fullName?: string;
    email?: string;
    biometricId?: string;
    deviceUserId?: number | string;
  } | null;
}

export const getDevicesApi = async () => {
  return await AxiosInstance.get(apiRoutes.devices);
};

export const addDeviceApi = async (payload: DevicePayload) => {
  return await AxiosInstance.post(apiRoutes.devices, payload);
};

export const updateDeviceApi = async (id: string, payload: Partial<DevicePayload>) => {
  return await AxiosInstance.put(`${apiRoutes.devices}/${id}`, payload);
};

export const deleteDeviceApi = async (id: string) => {
  return await AxiosInstance.delete(`${apiRoutes.devices}/${id}`);
};

export const testDeviceConnectionApi = async (id: string) => {
  return await AxiosInstance.post(`${apiRoutes.devices}/${id}/test-connection`);
};

export const syncDeviceLogsApi = async (id: string) => {
  return await AxiosInstance.post(`${apiRoutes.devices}/${id}/sync-logs`);
};

export const getMachineUsersApi = async (id: string) => {
  return await AxiosInstance.get(`${apiRoutes.devices}/${id}/machine-users`);
};

export const syncAllDevicesApi = async () => {
  return await AxiosInstance.post(`${apiRoutes.devices}/sync-all`);
};

export const getConnectionInfoApi = async () => AxiosInstance.get(`${apiRoutes.devices}/connection-info`);
export const getDiscoveredDevicesApi = async () => AxiosInstance.get(`${apiRoutes.devices}/discovered`);
export const requestMachineUsersApi = async (id: string) => AxiosInstance.post(`${apiRoutes.devices}/${id}/request-users`);
export const rotateDeviceKeyApi = async (id: string) => AxiosInstance.post(`${apiRoutes.devices}/${id}/rotate-key`);
export const listBridgeAgentsApi = async () => AxiosInstance.get(`${apiRoutes.devices}/agents`);
export const createBridgeAgentApi = async (name: string) => AxiosInstance.post(`${apiRoutes.devices}/agents`, { name });
export const deleteBridgeAgentApi = async (id: string) => AxiosInstance.delete(`${apiRoutes.devices}/agents/${id}`);
