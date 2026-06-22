import API from "./api";

export const getUsers = async () => {
  const res = await API.get("/user/all-users");
  return res.data;
};

export const getUserById = async (id) => {
  const res = await API.get(`/user/${id}`);
  return res.data;
};

export const createUser = async (data) => {
  const res = await API.post(
    "/user/add-user",
    data,
  );

  return res.data;
};

export const updateUser = async (
  id,
  data
) => {
  const res = await API.put(
    `/user/update-user/${id}`,
    data,
  );

  return res.data;
};

export const deleteUser = async (id) => {
  const res = await API.delete(
    `/user/delete-user/${id}`
  );

  return res.data;
};