import { AxiosInstance } from "@/services/axiosInstance";
import { apiRoutes } from "@/services/apiRoutes";

export interface CreateTrialPayload {
  name: string;
  phoneNumber: string;
  email: string;
  durationInDays: number;
}

export const getTrialsApi = async () => {
  return await AxiosInstance.get(apiRoutes.trials);
};

export const createTrialApi = async (data: CreateTrialPayload) => {
  return await AxiosInstance.post(apiRoutes.trials, data);
};

/** Marks a trial as converted to a paying member. */
export const markTrialConvertedApi = async (trialId: string) => {
  return await AxiosInstance.put(`${apiRoutes.trials}/${trialId}/status`);
};
