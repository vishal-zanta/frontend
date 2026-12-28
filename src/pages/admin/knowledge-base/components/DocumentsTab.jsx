import React, { useState } from "react";
import moment from "moment";
import { FileText, CalendarDays, Eye, Trash2, Upload, X, Loader2 } from "lucide-react";
import MyTable from "@/components/MyTable";
import EditDialog from "@/components/EditDialog";
import DeleteDialog from "@/components/DeleteDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import useIsMobile from "@/hooks/useIsMobile";
import { fileSize, getErrorToast } from "@/utils/helpers";
import { useLanguage } from "@/context/LanguageContext";
import {
  useDeleteKnowledgeDocument,
  useUploadKnowledgeDocument,
} from "../hooks";

const MAX_FILES = 20;
const MAX_FILE_SIZE = 50 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "text/plain",
  "text/markdown",
  "text/csv",
  "application/json",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const ALLOWED_EXTENSIONS = [".pdf", ".txt", ".md", ".csv", ".json", ".doc", ".docx"];

const STATUS_BADGE = {
  READY:
    "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  FLAGGED:
    "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  FAILED: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
};

export default function DocumentsTab({ documentsData, isLoading, error }) {
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const [viewDoc, setViewDoc] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [docTitle, setDocTitle] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);

  const deleteMutation = useDeleteKnowledgeDocument({
    onSuccess: () => setDeleteTarget(null),
  });

  const uploadMutation = useUploadKnowledgeDocument({
    onSuccess: () => {
      setIsUploadOpen(false);
      setDocTitle("");
      setSelectedFiles([]);
    },
  });

  const handleFileSelect = (e) => {
    const incoming = Array.from(e.target.files || []);
    e.target.value = "";
    if (!incoming.length) return;

    const valid = [];
    for (const file of incoming) {
      const ext = `.${(file.name.split(".").pop() || "").toLowerCase()}`;
      const isSupported =
        ALLOWED_MIME_TYPES.has(file.type) || ALLOWED_EXTENSIONS.includes(ext);
      if (!isSupported) {
        getErrorToast(
          t(
            `Unsupported file type: ${file.name}. Allowed: PDF, TXT, MD, CSV, JSON, DOC, DOCX.`,
            `असमर्थित फ़ाइल प्रकार: ${file.name}।`,
          ),
        );
        continue;
      }
      if (file.size > MAX_FILE_SIZE) {
        getErrorToast(
          t(
            `File "${file.name}" exceeds 50 MB limit.`,
            `फ़ाइल "${file.name}" 50 MB की सीमा से अधिक है।`,
          ),
        );
        continue;
      }
      valid.push(file);
    }

    setSelectedFiles((prev) => {
      const combined = [...prev, ...valid];
      if (combined.length > MAX_FILES) {
        getErrorToast(
          t(
            `Maximum ${MAX_FILES} files allowed per upload.`,
            `प्रति अपलोड अधिकतम ${MAX_FILES} फ़ाइलें अनुमत हैं।`,
          ),
        );
        return combined.slice(0, MAX_FILES);
      }
      return combined;
    });
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (selectedFiles.length === 0) {
      getErrorToast(
        t("Please select at least one file.", "कृपया कम से कम एक फ़ाइल चुनें।"),
      );
      return;
    }
    const trimmedTitle = docTitle.trim();
    if (trimmedTitle && (trimmedTitle.length < 1 || trimmedTitle.length > 100)) {
      getErrorToast(
        t(
          "Title must be between 1 and 100 characters.",
          "शीर्षक 1 से 100 अक्षरों के बीच होना चाहिए।",
        ),
      );
      return;
    }
    const formData = new FormData();
    selectedFiles.forEach((file) => {
      formData.append("files", file);
    });
    if (trimmedTitle) {
      formData.append("kind", trimmedTitle);
    }
    uploadMutation.mutate(formData);
  };

  const documents = Array.isArray(documentsData?.data?.data?.documents)
    ? documentsData.data.data.documents
    : [];

  const tableHeaders = [
    { id: "name", label: t("Title", "शीर्षक") },
    { id: "kind", label: t("Type", "प्रकार"), className: "w-28" },
    { id: "size", label: t("Size", "आकार"), className: "w-28" },
    { id: "status", label: t("Status", "स्थिति"), className: "w-28" },
    { id: "addedAt", label: t("Added At", "जोड़ा गया") },
    {
      id: "action",
      label: t("Action", "कार्रवाई"),
      className: "w-24 text-center",
    },
  ];

  const tableBody = documents.map((doc) => ({
    name: {
      render: () => (
        <div
          className="flex items-center gap-2 max-w-md"
          title={doc.name || "-"}
        >
          <FileText className="w-4 h-4 text-primary shrink-0" />
          <span className="text-sm font-medium text-foreground truncate">
            {doc.name || "-"}
          </span>
        </div>
      ),
    },
    kind: {
      render: () => (
        <Badge
          variant="outline"
          className="text-[10px] uppercase tracking-wider bg-primary/10 text-primary border-primary/20"
        >
          {doc.kind || "-"}
        </Badge>
      ),
    },
    size: {
      value: doc.sizeBytes != null ? fileSize(doc.sizeBytes) : "-",
      className: "text-xs text-muted-foreground whitespace-nowrap",
    },
    status: {
      render: () => (
        <Badge
          variant="outline"
          className={`text-[10px] ${STATUS_BADGE[doc.status] || "bg-muted/50 text-muted-foreground border-border"}`}
        >
          {doc.status || "-"}
        </Badge>
      ),
    },
    addedAt: {
      value:
        doc.addedAt && moment(doc.addedAt).isValid()
          ? moment(doc.addedAt).format("DD MMM YYYY, hh:mm A")
          : "-",
      className: "text-xs text-muted-foreground whitespace-nowrap",
    },
    action: {
      className: "text-center",
      render: () => (
        <div className="flex items-center justify-center gap-1">
          <Button
            type="button"
            size="icon"
            variant="ghost"
            className="h-8 w-8 cursor-pointer"
            title={t("View Details", "विवरण देखें")}
            onClick={() => setViewDoc(doc)}
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            className="h-8 w-8 text-destructive hover:text-destructive cursor-pointer"
            title={t("Delete Document", "दस्तावेज़ हटाएं")}
            onClick={() => setDeleteTarget(doc)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  }));

  return (
    <>
      <div className="flex justify-end mb-3">
        <Button
          type="button"
          size="sm"
          onClick={() => setIsUploadOpen(true)}
          className="gap-1.5 cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          <span>{t("Upload Documents", "दस्तावेज़ अपलोड करें")}</span>
        </Button>
      </div>

      <LoaderErrWrapper
      isLoading={isLoading}
      error={error?.response?.data?.message || error?.message}
    >
      {documents.length === 0 ? (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-sm text-muted-foreground">
          {t("No documents found.", "कोई दस्तावेज़ नहीं मिला।")}
        </div>
      ) : isMobile ? (
        <div className="grid grid-cols-1 gap-3">
          {documents.map((doc) => (
            <div
              key={doc.id || doc.name}
              className="bg-card rounded-xl border border-border p-4 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground break-all">
                    {doc.name || "-"}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Badge
                    variant="outline"
                    className={`text-[10px] shrink-0 ${STATUS_BADGE[doc.status] || "bg-muted/50 text-muted-foreground border-border"}`}
                  >
                    {doc.status || "-"}
                  </Badge>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 cursor-pointer"
                    title={t("View Details", "विवरण देखें")}
                    onClick={() => setViewDoc(doc)}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 text-destructive hover:text-destructive cursor-pointer"
                    title={t("Delete Document", "दस्तावेज़ हटाएं")}
                    onClick={() => setDeleteTarget(doc)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground flex-wrap">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="text-[10px] uppercase tracking-wider bg-primary/10 text-primary border-primary/20"
                  >
                    {doc.kind || "-"}
                  </Badge>
                  <span>
                    {doc.sizeBytes != null ? fileSize(doc.sizeBytes) : "-"}
                  </span>
                </div>
                {doc.addedAt && moment(doc.addedAt).isValid() && (
                  <span className="flex items-center gap-1">
                    <CalendarDays className="w-3 h-3" />
                    {moment(doc.addedAt).format("DD MMM YYYY")}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <MyTable tableHeaders={tableHeaders} tableBody={tableBody} />
        </div>
      )}
    </LoaderErrWrapper>

      {viewDoc && (
        <EditDialog
          isHideFooter
          onClose={() => setViewDoc(null)}
          title={t("Document Details", "दस्तावेज़ विवरण")}
          bodyClassname="max-w-lg"
        >
          <div className="pb-5 space-y-3 text-xs">
            <div className="flex items-center justify-between gap-2 bg-muted/40 border border-border rounded-lg p-3">
              <Badge
                variant="outline"
                className="text-[10px] uppercase tracking-wider bg-primary/10 text-primary border-primary/20"
              >
                {viewDoc.kind || "-"}
              </Badge>
              <Badge
                variant="outline"
                className={`text-[10px] ${STATUS_BADGE[viewDoc.status] || "bg-muted/50 text-muted-foreground border-border"}`}
              >
                {viewDoc.status || "-"}
              </Badge>
            </div>

            <div className="space-y-1">
              <div className="text-[11px] text-muted-foreground font-medium">
                {t("Document Name", "दस्तावेज़ का नाम")}
              </div>
              <div className="text-sm font-medium text-foreground bg-muted/30 border border-border rounded-lg p-2.5 break-all">
                {viewDoc.name || "-"}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <div className="text-[11px] text-muted-foreground font-medium">
                  {t("Size", "आकार")}
                </div>
                <div className="text-sm text-foreground bg-muted/30 border border-border rounded-lg p-2.5">
                  {viewDoc.sizeBytes != null ? fileSize(viewDoc.sizeBytes) : "-"}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] text-muted-foreground font-medium">
                  {t("Text Characters", "पाठ वर्ण")}
                </div>
                <div className="text-sm text-foreground bg-muted/30 border border-border rounded-lg p-2.5">
                  {viewDoc.textChars != null
                    ? Number(viewDoc.textChars).toLocaleString("en-IN")
                    : "-"}
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[11px] text-muted-foreground font-medium">
                {t("Added At", "जोड़ा गया")}
              </div>
              <div className="text-sm text-foreground bg-muted/30 border border-border rounded-lg p-2.5">
                {viewDoc.addedAt && moment(viewDoc.addedAt).isValid()
                  ? moment(viewDoc.addedAt).format("DD MMM YYYY, hh:mm A")
                  : "-"}
              </div>
            </div>

            {viewDoc.error && (
              <div className="space-y-1">
                <div className="text-[11px] text-destructive font-medium">
                  {t("Error", "त्रुटि")}
                </div>
                <div className="text-xs text-destructive bg-destructive/10 border border-destructive/20 rounded-lg p-2.5 break-words">
                  {String(viewDoc.error)}
                </div>
              </div>
            )}
          </div>
        </EditDialog>
      )}
      {deleteTarget && (
        <DeleteDialog
          title={deleteTarget.name}
          onClose={() => setDeleteTarget(null)}
          onDelete={() =>
            deleteMutation.mutate(deleteTarget.id || deleteTarget._id)
          }
          deleting={deleteMutation.isPending}
        />
      )}
      {isUploadOpen && (
        <EditDialog
          title={t("Upload Documents", "दस्तावेज़ अपलोड करें")}
          onClose={() => {
            if (uploadMutation.isPending) return;
            setIsUploadOpen(false);
          }}
          isHideFooter={true}
          bodyClassname="max-w-lg"
        >
          <form onSubmit={handleUploadSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="kb-doc-title">
                {t("Title", "शीर्षक")}{" "}
                <span className="text-xs text-muted-foreground font-normal">
                  ({t("Optional, 1-100 chars", "वैकल्पिक, 1-100 अक्षर")})
                </span>
              </Label>
              <Input
                id="kb-doc-title"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                maxLength={100}
                placeholder={t(
                  "e.g. Helpline Service Guide",
                  "उदा. हेल्पलाइन सेवा गाइड",
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="kb-doc-files">
                {t("Files", "फ़ाइलें")}{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                id="kb-doc-files"
                type="file"
                multiple
                accept=".pdf,.txt,.md,.csv,.json,.doc,.docx"
                onChange={handleFileSelect}
                className="cursor-pointer"
              />
              <p className="text-[11px] text-muted-foreground">
                {t(
                  "Max 20 files, 50 MB each. Supported: PDF, TXT, MD, CSV, JSON, DOC, DOCX.",
                  "अधिकतम 20 फ़ाइलें, प्रत्येक 50 MB। समर्थित: PDF, TXT, MD, CSV, JSON, DOC, DOCX.",
                )}
              </p>
            </div>

            {selectedFiles.length > 0 && (
              <div className="max-h-40 overflow-y-auto space-y-1.5 border border-border rounded-lg p-2 bg-muted/20">
                {selectedFiles.map((file, idx) => (
                  <div
                    key={`${file.name}-${idx}`}
                    className="flex items-center justify-between gap-2 text-xs bg-background border border-border/60 rounded-md px-2.5 py-1.5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="truncate font-medium">{file.name}</span>
                      <span className="text-muted-foreground shrink-0">
                        ({fileSize(file.size)})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedFiles((prev) =>
                          prev.filter((_, i) => i !== idx),
                        )
                      }
                      className="text-muted-foreground hover:text-destructive cursor-pointer shrink-0"
                      title={t("Remove", "हटाएं")}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end gap-2 py-4 border-t border-border">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsUploadOpen(false)}
                disabled={uploadMutation.isPending}
                className="cursor-pointer"
              >
                {t("Cancel", "रद्द करें")}
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={
                  uploadMutation.isPending || selectedFiles.length === 0
                }
                className="gap-1.5 cursor-pointer"
              >
                {uploadMutation.isPending ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>{t("Uploading...", "अपलोड हो रहा है...")}</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-3.5 h-3.5" />
                    <span>{t("Save", "सहेजें")}</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        </EditDialog>
      )}
    </>
  );
}
