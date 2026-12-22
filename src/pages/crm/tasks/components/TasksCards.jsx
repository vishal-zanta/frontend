import React from "react";
import moment from "moment";
import {
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
  Loader2,
  CalendarDays,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ComplaintId } from "@/components/ComplaintDetailDialog";
import { useLanguage } from "@/context/LanguageContext";

const PRIORITY_BADGE = {
  HIGH: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  MEDIUM:
    "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  LOW: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
};

export default function TasksCards({
  tasks = [],
  onEdit,
  onDelete,
  onToggle,
  togglingId = null,
}) {
  const { t } = useLanguage();

  return (
    <div className="divide-y divide-border">
      {tasks.map((task) => {
        const id = task._id || task.id;
        const isToggling = togglingId === id;
        const grievanceCode =
          task.grievance?.grievanceId ||
          task.grievance?.internalId ||
          (typeof task.grievanceId === "string" ? task.grievanceId : null);

        return (
          <div key={id} className="p-4 space-y-2.5 bg-card">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <button
                  type="button"
                  disabled={isToggling}
                  onClick={() => onToggle(id)}
                  className="mt-0.5 shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {isToggling ? (
                    <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                  ) : task.isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Circle className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
                <div className="min-w-0">
                  <div
                    className={`text-sm font-medium ${
                      task.isCompleted
                        ? "line-through text-muted-foreground"
                        : "text-foreground"
                    }`}
                  >
                    {task.title}
                  </div>
                  {task.notes && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {task.notes}
                    </p>
                  )}
                </div>
              </div>
              <Badge
                variant="outline"
                className={`text-[10px] shrink-0 ${PRIORITY_BADGE[task.priority] || PRIORITY_BADGE.MEDIUM}`}
              >
                {task.priority || "MEDIUM"}
              </Badge>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground flex-wrap">
              <div className="flex items-center gap-3"> 
                {grievanceCode && <ComplaintId id={grievanceCode} complaint={{grievanceId :grievanceCode }} />}
                {task.dueDate && moment(task.dueDate).isValid() && (
                  <span className="flex items-center gap-1">
                    <CalendarDays className="w-3 h-3" />
                    {moment(task.dueDate).format("DD MMM YYYY")}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 cursor-pointer"
                  onClick={() => onEdit(task)}
                >
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 text-destructive hover:text-destructive cursor-pointer"
                  onClick={() => onDelete(task)}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
