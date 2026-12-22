import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  toggleTask,
  deleteTask,
} from "./api";
import { getSuccessToast, getErrorToast } from "@/utils/helpers";

export const TASKS_QUERY_KEY = "tasks";

export const useGetTasks = (params = {}, options = {}) => {
  return useQuery({
    queryKey: [TASKS_QUERY_KEY, params],
    queryFn: () => getTasks(params),
    ...options,
  });
};

export const useGetTaskById = (id, options = {}) => {
  return useQuery({
    queryKey: [TASKS_QUERY_KEY, "detail", id],
    queryFn: () => getTaskById(id),
    enabled: Boolean(id),
    ...options,
  });
};

export const useCreateTask = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTask,
    onSuccess: (res, variables, context) => {
      getSuccessToast(res?.data?.message || "Task created successfully");
      queryClient.invalidateQueries({ queryKey: [TASKS_QUERY_KEY] });
      options?.onSuccess?.(res, variables, context);
    },
    onError: (err, variables, context) => {
      getErrorToast(err);
      options?.onError?.(err, variables, context);
    },
  });
};

export const useUpdateTask = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateTask,
    onSuccess: (res, variables, context) => {
      getSuccessToast(res?.data?.message || "Task updated successfully");
      queryClient.invalidateQueries({ queryKey: [TASKS_QUERY_KEY] });
      options?.onSuccess?.(res, variables, context);
    },
    onError: (err, variables, context) => {
      getErrorToast(err);
      options?.onError?.(err, variables, context);
    },
  });
};

export const useToggleTask = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: toggleTask,
    onSuccess: (res, variables, context) => {
      getSuccessToast(res?.data?.message || "Task status updated");
      queryClient.invalidateQueries({ queryKey: [TASKS_QUERY_KEY] });
      options?.onSuccess?.(res, variables, context);
    },
    onError: (err, variables, context) => {
      getErrorToast(err);
      options?.onError?.(err, variables, context);
    },
  });
};

export const useDeleteTask = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTask,
    onSuccess: (res, variables, context) => {
      getSuccessToast(res?.data?.message || "Task deleted successfully");
      queryClient.invalidateQueries({ queryKey: [TASKS_QUERY_KEY] });
      options?.onSuccess?.(res, variables, context);
    },
    onError: (err, variables, context) => {
      getErrorToast(err);
      options?.onError?.(err, variables, context);
    },
  });
};
