import instance from "@/lib/axios";

export const getKnowledgeStatus = (params) => {
  return instance.get("/support-chat/admin/knowledge", { params });
};

export const getKnowledgeQuestions = (params) => {
  return instance.get("/support-chat/admin/knowledge/questions", { params });
};

export const getKnowledgeContacts = (params) => {
  return instance.get("/support-chat/admin/knowledge/contacts", { params });
};

export const getKnowledgeDocuments = (params) => {
  return instance.get("/support-chat/admin/knowledge/documents", { params });
};

export const uploadKnowledgeDocument = (data) => {
  return instance.post("/support-chat/admin/knowledge/documents", data);
};

export const deleteKnowledgeDocument = (documentId) => {
  return instance.delete(`/support-chat/admin/knowledge/documents/${documentId}`);
};
export const searchKnowledgeDocument = (payload) => {
  return instance.post("/support-chat/admin/knowledge/search", payload);
};

