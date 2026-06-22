import api from "./api";

export const login = async (userData) => {
  const response = await api.post("/auth/login", userData);
  return response.data;
};

export const signup = async (userData) => {
  const response = await api.post("/auth/signup", userData);
  return response.data;
};

export const forgot = async (userData) => {
  const response = await api.post("/auth/forgotpassword", userData);
  return response.data;
};

export const reset = async (userData) => {
  const response = await api.put("/auth/resetpassword", userData);
  return response.data;
};