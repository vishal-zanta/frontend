import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getKnowledgeStatus,
  getKnowledgeQuestions,
  getKnowledgeContacts,
  getKnowledgeDocuments,
  uploadKnowledgeDocument,
  deleteKnowledgeDocument,
  searchKnowledgeDocument,
} from "./api";
import { getSuccessToast, getErrorToast } from "@/utils/helpers";

export const KNOWLEDGE_BASE_QUERY_KEY = "knowledge-base";

export const useGetKnowledgeStatus = (params = {}, options = {}) => {
  return useQuery({
    queryKey: [KNOWLEDGE_BASE_QUERY_KEY, "status", params],
    queryFn: () => getKnowledgeStatus(params),
    ...options,
  });
};

export const useGetKnowledgeQuestions = (params = {}, options = {}) => {
  return useQuery({
    queryKey: [KNOWLEDGE_BASE_QUERY_KEY, "questions", params],
    queryFn: () => getKnowledgeQuestions(params),
    ...options,
  });
};

export const useGetKnowledgeContacts = (params = {}, options = {}) => {
  return useQuery({
    queryKey: [KNOWLEDGE_BASE_QUERY_KEY, "contacts", params],
    queryFn: () => getKnowledgeContacts(params),
    ...options,
  });
};

export const useGetKnowledgeDocuments = (params = {}, options = {}) => {
  return useQuery({
    queryKey: [KNOWLEDGE_BASE_QUERY_KEY, "documents", params],
    queryFn: () => getKnowledgeDocuments(params),
    ...options,
  });
};

export const useUploadKnowledgeDocument = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: uploadKnowledgeDocument,
    onSuccess: (res, variables, context) => {
      getSuccessToast(
        res?.data?.message || "Document uploaded successfully",
      );
      queryClient.invalidateQueries({ queryKey: [KNOWLEDGE_BASE_QUERY_KEY] });
      options?.onSuccess?.(res, variables, context);
    },
    onError: (err, variables, context) => {
      getErrorToast(err);
      options?.onError?.(err, variables, context);
    },
  });
};

export const useDeleteKnowledgeDocument = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteKnowledgeDocument,
    onSuccess: (res, variables, context) => {
      getSuccessToast(
        res?.data?.message || "Document deleted successfully",
      );
      queryClient.invalidateQueries({ queryKey: [KNOWLEDGE_BASE_QUERY_KEY] });
      options?.onSuccess?.(res, variables, context);
    },
    onError: (err, variables, context) => {
      getErrorToast(err);
      options?.onError?.(err, variables, context);
    },
  });
};

export const useSearchKnowledgeDocument = (options = {}) => {
  return useMutation({
    mutationFn: searchKnowledgeDocument,
    onSuccess: (res, variables, context) => {
      options?.onSuccess?.(res, variables, context);
    },
    onError: (err, variables, context) => {
      getErrorToast(err);
      options?.onError?.(err, variables, context);
    },
  });
};
