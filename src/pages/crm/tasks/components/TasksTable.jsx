import React from "react";
import moment from "moment";
import { CheckCircle2, Circle, Pencil, Trash2, Loader2 } from "lucide-react";
import MyTable from "@/components/MyTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ComplaintId } from "@/components/ComplaintDetailDialog";
import { useLanguage } from "@/context/LanguageContext";
import useIsMobile from "@/hooks/useIsMobile";
import TasksCards from "./TasksCards";

const PRIORITY_BADGE = {
  HIGH: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  MEDIUM:
    "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  LOW: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
};

export default function TasksTable({
  tasks = [],
  onEdit,
  onDelete,
  onToggle,
  togglingId = null,
    pagination= null
}) {
  const { t } = useLanguage();
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <>
      <TasksCards
        tasks={tasks}
        onEdit={onEdit}
        onDelete={onDelete}
        onToggle={onToggle}
        togglingId={togglingId}
        />
        {pagination}
        </>
    );
  }

  const tableHeaders = [
    { id: "toggle", label: "", className: "w-10 text-center" },
    { id: "title", label: t("Task", "कार्य") },
    { id: "grievance", label: t("Complaint", "शिकायत") },
    { id: "priority", label: t("Priority", "प्राथमिकता") },
    { id: "dueDate", label: t("Due Date", "नियत तिथि") },
    { id: "status", label: t("Status", "स्थिति") },
    { id: "actions", label: t("Actions", "कार्रवाई"), className: "text-right" },
  ];

  const tableBody = tasks.map((task) => {
    const id = task._id || task.id;
    const isToggling = togglingId === id;
    const grievanceCode =
      task.grievance?.grievanceId ||
      task.grievance?.internalId ||
      (typeof task.grievanceId === "string" ? task.grievanceId : null);

    return {
      toggle: {
        className: "text-center",
        render: () => (
          <button
            type="button"
            disabled={isToggling}
            onClick={() => onToggle(id)}
            className="p-1 rounded-md hover:bg-muted transition-colors cursor-pointer disabled:opacity-50"
            title={
              task.isCompleted
                ? t("Mark as pending", "लंबित चिह्नित करें")
                : t("Mark as done", "पूर्ण चिह्नित करें")
            }
          >
            {isToggling ? (
              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
            ) : task.isCompleted ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <Circle className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
        ),
      },
      title: {
        render: () => (
          <div className="max-w-md">
            <div
              className={`font-medium text-sm ${
                task.isCompleted
                  ? "line-through text-muted-foreground"
                  : "text-foreground"
              }`}
            >
              {task.title}
            </div>
            {task.notes && (
              <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                {task.notes}
              </p>
            )}
          </div>
        ),
      },
      grievance: {
        render: () =>
          grievanceCode ? (
            <ComplaintId id={grievanceCode} complaint={{grievanceId :grievanceCode }} className="text-xs" />
          ) : (
            <span className="text-xs text-muted-foreground">-</span>
          ),
      },
      priority: {
        render: () => (
          <Badge
            variant="outline"
            className={`text-[10px] ${PRIORITY_BADGE[task.priority] || PRIORITY_BADGE.MEDIUM}`}
          >
            {task.priority || "MEDIUM"}
          </Badge>
        ),
      },
      dueDate: {
        value:
          task.dueDate && moment(task.dueDate).isValid()
            ? moment(task.dueDate).format("DD MMM YYYY")
            : "-",
        className: "text-xs text-muted-foreground whitespace-nowrap",
      },
      status: {
        render: () => (
          <Badge
            variant="outline"
            className={`text-[10px] ${
              task.isCompleted
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
            }`}
          >
            {task.isCompleted
              ? t("Completed", "पूर्ण")
              : t("Pending", "लंबित")}
          </Badge>
        ),
      },
      actions: {
        className: "text-right",
        render: () => (
          <div className="flex items-center justify-end gap-1">
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="h-8 w-8 cursor-pointer"
              onClick={() => onEdit(task)}
              title={t("Edit Task", "कार्य संपादित करें")}
            >
              <Pencil className="w-3.5 h-3.5" />
            </Button>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="h-8 w-8 text-destructive hover:text-destructive cursor-pointer"
              onClick={() => onDelete(task)}
              title={t("Delete Task", "कार्य हटाएं")}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        ),
      },
    };
  });

  return <MyTable  tableHeaders={tableHeaders} tableBody={tableBody} pagination={pagination} />;
} 
