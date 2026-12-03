import { AxiosInstance } from "../../axios/axiosInstance";
import { apiRoutes } from "../../utils/ApiRoutes";

export const getTodayAttendanceApi = async () => {
  const response = await AxiosInstance.get(apiRoutes.attendanceToday);
  return response;
};

export const getMemberAttendanceHistoryApi = async () => {
  const response = await AxiosInstance.get(apiRoutes.attendanceHistory);
  return response;
};

export const getMemberMonthAttendanceApi = async (memberId: string, year: number, month: number) => {
  // month is 1-based; backend accepts ?year=2026&month=11
  const response = await AxiosInstance.get(`/members/${memberId}/attendance`, {
    params: { year, month },
  });
  return response;
};
