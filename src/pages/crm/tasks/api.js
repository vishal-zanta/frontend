import instance from "@/lib/axios";

export const createTask = (data) => {
  return instance.post("/tasks", data);
};

export const getTasks = (params) => {
  return instance.get("/tasks", { params });
};

export const getTaskById = (id) => {
  return instance.get(`/tasks/${id}`);
};

export const updateTask = ({ id, data }) => {
  return instance.patch(`/tasks/${id}`, data);
};

export const toggleTask = (id) => {
  return instance.patch(`/tasks/${id}/toggle`);
};

export const deleteTask = (id) => {
  return instance.delete(`/tasks/${id}`);
};
