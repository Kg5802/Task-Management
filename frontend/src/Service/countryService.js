import API from "./api";

export const getCountries = async () => {
  const res = await API.get("/country/all-country");
  return res.data;
};

export const getCountryById = async (id) => {
  const res = await API.get(`/country/${id}`);
  return res.data;
};

export const createCountry = async (data) => {
  const res = await API.post("/country/add-country",data,);
  return res.data;
};

export const updateCountry = async (id, data) => {
  const res = await API.put(`/country/update-country/${id}`, data);
  return res.data;
};

export const deleteCountry = async (id) => {
  console.log(id);
  const res = await API.delete(`/country/delete-country/${id}`);
  return res.data;
};