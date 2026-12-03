import { AxiosInstance } from "@/services/axiosInstance";

export const updatePermissionApi = (userId: string, data: { canAddMember: boolean }) => {
  return AxiosInstance.patch(`/users/${userId}/permissions`, data);
};
