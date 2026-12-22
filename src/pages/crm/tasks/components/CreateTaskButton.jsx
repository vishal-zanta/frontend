import React, { useState } from "react";
import { ListTodo } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import TaskFormDialog from "./TaskFormDialog";

export default function CreateTaskButton({
  grievanceId,
  grievanceLabel,
  size = "sm",
  variant = "outline",
  className = "",
}) {
  const { profiledata } = useAuth();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const canCreateTask = Boolean(profiledata?.isCCE || profiledata?.isCCS);
  if (!canCreateTask || !grievanceId) return null;

  return (
    <>
      <Button
        type="button"
        size={size}
        variant={variant}
        onClick={() => setOpen(true)}
        className={`flex items-center gap-1.5 text-xs cursor-pointer ${className}`}
      >
        <ListTodo className="w-3.5 h-3.5" />
        <span>{t("Add Task", "कार्य जोड़ें")}</span>
      </Button>

      {open && (
        <TaskFormDialog
          open={open}
          onClose={() => setOpen(false)}
          grievanceId={grievanceId}
          grievanceLabel={grievanceLabel}
        />
      )}
    </>
  );
}
