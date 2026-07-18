import api from "./api";

export const getEmployees = async () => {
  const response = await api.get("/employees");
  return response.data;
};

export const createEmployee = async (employeeData: any) => {
  const response = await api.post("/employees", employeeData);
  return response.data;
};

export const getEmployeeById = async (id: string) => {
  const response = await api.get(`/employees/${id}`);
  return response.data;
};

export const updateEmployee = async (id: string, employeeData: any) => {
  const response = await api.put(`/employees/${id}`, employeeData);
  return response.data;
};

export const deleteEmployee = async (id: string) => {
  const response = await api.delete(`/employees/${id}`);
  return response.data;
};

export const searchEmployees = async (search: string) => {
  const response = await api.get(`/employees?search=${search}`);
  return response.data;
};

export const getOrganizationTree = async () => {
  const response = await api.get("/employees/organization/tree");
  return response.data;
};

export const assignManager = async (id: string, managerId: string) => {
  const response = await api.patch(`/employees/${id}/manager`, {
    managerId,
  });

  return response.data;
};
