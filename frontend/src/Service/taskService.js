import API from "./api";

export const getTasks = async () => {
  const res = await API.get("/task/all-task");
  return res.data;
};

export const getTaskById = async (id) => {
  const res = await API.get(`/task/${id}`);
  return res.data;
};

export const createTask = async (data) => {
  const res = await API.post(
    "/task/add-task",
    data,
  );

  return res.data;
};

export const updateTask = async (
  id,
  data
) => {
  const res = await API.put(
    `/task/update-task/${id}`,
    data,
  );

  return res.data;
};

export const deleteTask = async (id) => {
  const res = await API.delete(
    `/task/delete-task/${id}`
  );

  return res.data;
};

export const completeTask = async (id) => {
  const res= await API.patch(
    `task/complete/${id}`
  );
  return res.data;
};