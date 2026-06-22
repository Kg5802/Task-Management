import API from "./api";

export const getStates = async () => {
  const res = await API.get("/state/all-states");
  return res.data;
};

export const getStateById = async (id) => {
  const res = await API.get(`/state/${id}`);
  return res.data;
};

export const createState = async (data) => {
  const res = await API.post("/state/add-state", data);
  return res.data;
};

export const updateState = async (id, data) => {
  const res = await API.put(`/state/update-state/${id}`, data);
  return res.data;
};

export const deleteState = async (id) => {
  const res = await API.delete(`/state/delete-state/${id}`);
  return res.data;
};