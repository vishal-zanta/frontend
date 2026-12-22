import React, { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { SectionTitle } from "@/components/ChartCard";
import { Button } from "@/components/ui/button";
import SearchDebounced from "@/components/debounced/SearchDebounced";
import Filter from "@/components/Filter";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import Pagination from "@/components/Pagination";
import DeleteDialog from "@/components/DeleteDialog";
import usePagination from "@/hooks/usePagination";
import { useLanguage } from "@/context/LanguageContext";
import { useGetTasks, useToggleTask, useDeleteTask } from "./hooks";
import TasksTable from "./components/TasksTable";
import TaskFormDialog from "./components/TaskFormDialog";

export default function Tasks() {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({});
  const [formOpen, setFormOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [togglingId, setTogglingId] = useState(null);

  const { page, limit, setPage, setLimit, limitOptions } = usePagination(
    1,
    [10, 20, 50, 100],
  );

  const queryParams = useMemo(
    () => ({
      page,
      limit,
      ...(search.trim() ? { search: search.trim() } : {}),
      ...(filters.isCompleted ? { isCompleted: filters.isCompleted } : {}),
      ...(filters.priority ? { priority: filters.priority } : {}),
    }),
    [page, limit, search, filters],
  );

  const { data, isLoading, error } = useGetTasks(queryParams);
  const tasks = data?.data?.data?.tasks || [];
  const totalPages = data?.data?.data?.pagination?.totalPages || 1;

  const toggleMutation = useToggleTask({
    onSettled: () => setTogglingId(null),
  });

  const deleteMutation = useDeleteTask({
    onSuccess: () => setDeleteTarget(null),
  });

  const filterOptions = useMemo(
    () => [
      {
        filterKey: "isCompleted",
        label: t("Status", "स्थिति"),
        options: [
          { label: t("Pending", "लंबित"), value: "false" },
          { label: t("Completed", "पूर्ण"), value: "true" },
        ],
      },
      {
        filterKey: "priority",
        label: t("Priority", "प्राथमिकता"),
        options: [
          { label: t("High", "उच्च"), value: "HIGH" },
          { label: t("Medium", "मध्यम"), value: "MEDIUM" },
          { label: t("Low", "कम"), value: "LOW" },
        ],
      },
    ],
    [t],
  );

  const handleToggle = (id) => {
    setTogglingId(id);
    toggleMutation.mutate(id);
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <SectionTitle
          title={t("My Tasks", "मेरे कार्य")}
          subtitle={t(
            "Manage follow-up tasks and linked complaint actions",
            "अनुवर्ती कार्यों और संबंधित शिकायत कार्रवाइयों का प्रबंधन करें",
          )}
        />
        <Button
          onClick={() => {
            setEditTask(null);
            setFormOpen(true);
          }}
          className="bg-primary hover:bg-primary/90 flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          {t("Add Task", "कार्य जोड़ें")}
        </Button>
      </div>

      <div className="bg-card rounded-xl border border-border p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <SearchDebounced
          handleDebouncedChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
          initialValue={search}
          placeholder={t(
            "Search by title or notes...",
            "शीर्षक या नोट्स से खोजें...",
          )}
          className="w-full sm:w-80"
          inputClassName="h-9 text-xs"
          isClearable={true}
        />
        <Filter
          filters={filters}
          setFilters={(next) => {
            setFilters(next);
            setPage(1);
          }}
          filterOptions={filterOptions}
        />
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <LoaderErrWrapper
          isLoading={isLoading}
          error={error?.response?.data?.message || error?.message}
        >
          {tasks.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              {t("No tasks found.", "कोई कार्य नहीं मिला।")}
            </div>
          ) : (
            <TasksTable
              tasks={tasks}
              onEdit={(task) => {
                setEditTask(task);
                setFormOpen(true);
              }}
              onDelete={(task) => setDeleteTarget(task)}
              onToggle={handleToggle}
              togglingId={toggleMutation.isPending ? togglingId : null}
              pagination={   <Pagination
        page={page}
        setPage={setPage}
        limit={limit}
        setLimit={setLimit}
        totalPage={totalPages}
        limitOptions={limitOptions}
      />}
            />
          )}
        </LoaderErrWrapper>
      </div>

   

      {formOpen && (
        <TaskFormDialog
          open={formOpen}
          onClose={() => {
            setFormOpen(false);
            setEditTask(null);
          }}
          task={editTask}
        />
      )}

      {deleteTarget && (
        <DeleteDialog
          title={deleteTarget.title}
          onClose={() => setDeleteTarget(null)}
          onDelete={() =>
            deleteMutation.mutate(deleteTarget._id || deleteTarget.id)
          }
          deleting={deleteMutation.isPending}
        />
      )}
    </div>
  );
}
