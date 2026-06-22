import API from "./api";

export const getCities = async () => {
  const res = await API.get("/city/all-cities");
  return res.data;
};

export const getCityById = async (id) => {
  const res = await API.get(`/city/${id}`);
  return res.data;
};

export const createCity = async (data) => {
  const res = await API.post("/city/add-city", data);
  return res.data;
};

export const updateCity = async (id, data) => {
  const res = await API.put(`/city/update-city/${id}`, data);
  return res.data;
};

export const deleteCity = async (id) => {
  const res = await API.delete(`/city/delete-city/${id}`);
  return res.data;
};