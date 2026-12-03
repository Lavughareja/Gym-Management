import { AxiosInstance } from "@/services/axiosInstance";
import { apiRoutes } from "@/services/apiRoutes";

/** Each role gets its own overview endpoint. */
export const getDashboardOverviewApi = async (role: string) => {
  let endpoint: string = apiRoutes.dashboardOverview;
  if (role === "trainer") endpoint = apiRoutes.trainerOverview;
  else if (role === "gymmanager" || role === "manager") endpoint = apiRoutes.managerOverview;
  return await AxiosInstance.get(endpoint);
};
