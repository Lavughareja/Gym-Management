import { AxiosInstance } from "@/services/axiosInstance";
import { apiRoutes } from "@/services/apiRoutes";

export interface DemoRequestPayload {
  fullName: string;
  gymName: string;
  email: string;
  phone: string;
  country: string;
}

/** Public "book a demo" form on the landing page. */
export const submitDemoRequestApi = async (data: DemoRequestPayload) => {
  return await AxiosInstance.post(apiRoutes.demoRequests, data);
};
