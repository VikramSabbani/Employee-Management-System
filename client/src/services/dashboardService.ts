import api from "./api";

export const getDashboardStats = async () => {
  const response = await api.get("/employees/dashboard/stats");
  return response.data;
};
