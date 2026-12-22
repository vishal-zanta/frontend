import React, { useMemo } from "react";
import { z } from "zod";
import moment from "moment";
import { Save, Loader2 } from "lucide-react";
import EditDialog from "@/components/EditDialog";
import RhfWrapper from "@/components/RhfWrapper";
import RhfInput from "@/components/rhfinputs/RhfInput";
import RhfTextarea from "@/components/rhfinputs/RhfTextarea";
import RhfSelect from "@/components/rhfinputs/RhfSelect";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { useCreateTask, useUpdateTask } from "../hooks";

const taskSchema = z.object({
  title: z
    .string({ required_error: "Title is required" })
    .trim()
    .min(1, "Title is required"),
  notes: z.string().optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
  dueDate: z.string().optional(),
});

export default function TaskFormDialog({
  open = true,
  onClose,
  task = null,
  grievanceId = null,
  grievanceLabel = null,
}) {
  const { t } = useLanguage();
  const isEdit = Boolean(task?._id || task?.id);

  const createMutation = useCreateTask({
    onSuccess: () => onClose?.(),
  });

  const updateMutation = useUpdateTask({
    onSuccess: () => onClose?.(),
  });

  const isLoading = createMutation.isPending || updateMutation.isPending;

  const priorityOptions = useMemo(
    () => [
      { label: t("Low", "कम"), value: "LOW" },
      { label: t("Medium", "मध्यम"), value: "MEDIUM" },
      { label: t("High", "उच्च"), value: "HIGH" },
    ],
    [t],
  );

  if (!open) return null;

  const initialValues = {
    title: task?.title || "",
    notes: task?.notes || "",
    priority: task?.priority || "MEDIUM",
    dueDate:
      task?.dueDate && moment(task.dueDate).isValid()
        ? moment(task.dueDate).format("YYYY-MM-DD")
        : "",
  };

  const handleSubmit = (formData) => {
    const existingGrievanceId =
      task?.grievance?._id || task?.grievanceId || grievanceId;

    const payload = {
      title: formData.title.trim(),
      ...(formData.notes?.trim() ? { notes: formData.notes.trim() } : {}),
      priority: formData.priority || "MEDIUM",
      ...(formData.dueDate
        ? { dueDate: new Date(formData.dueDate).toISOString() }
        : {}),
      ...(existingGrievanceId ? { grievanceId: existingGrievanceId } : {}),
    };

    if (isEdit) {
      updateMutation.mutate({
        id: task._id || task.id,
        data: payload,
      });
    } else {
      createMutation.mutate(payload);
    }
  };

  const linkedLabel =
    grievanceLabel ||
    task?.grievance?.grievanceId ||
    task?.grievance?.internalId ||
    null;

  return (
    <EditDialog
      isHideFooter
      onClose={onClose}
      title={
        isEdit
          ? t("Update Task", "कार्य अपडेट करें")
          : t("Create Task", "कार्य बनाएं")
      }
      bodyClassname="max-w-lg"
    >
      <RhfWrapper
        initialValues={initialValues}
        isValidation={true}
        validationSchema={taskSchema}
        onSubmit={handleSubmit}
      >
        <div className="space-y-4">
          {linkedLabel && (
            <div className="rounded-lg bg-muted/50 border border-border px-3 py-2 text-xs text-muted-foreground">
              {t("Linked Complaint:", "जुड़ी शिकायत:")}{" "}
              <span className="font-mono font-semibold text-primary">
                {linkedLabel}
              </span>
            </div>
          )}

          <RhfInput
            name="title"
            label={t("Title", "शीर्षक")}
            placeholder={t("Enter task title", "कार्य का शीर्षक दर्ज करें")}
            required={true}
          />

          <RhfTextarea
            name="notes"
            label={t("Notes", "नोट्स")}
            placeholder={t(
              "Add follow-up notes (optional)",
              "अनुवर्ती नोट्स जोड़ें (वैकल्पिक)",
            )}
            rows={3}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <RhfSelect
              name="priority"
              label={t("Priority", "प्राथमिकता")}
              options={priorityOptions}
              placeholder={t("Select priority", "प्राथमिकता चुनें")}
            />

            <RhfInput
              name="dueDate"
              label={t("Due Date", "नियत तिथि")}
              type="date"
              min={moment().format("YYYY-MM-DD")}
            />
          </div>

          <div className="flex gap-2 pt-2 mt-4 sticky bottom-0 bg-card pb-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              disabled={isLoading}
            >
              {t("Cancel", "रद्द करें")}
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-primary hover:bg-primary/90 flex items-center justify-center gap-1.5"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {t("Saving...", "सहेज रहा है...")}
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  {isEdit
                    ? t("Update Task", "अपडेट करें")
                    : t("Create Task", "कार्य बनाएं")}
                </>
              )}
            </Button>
          </div>
        </div>
      </RhfWrapper>
    </EditDialog>
  );
}
