import { TASK_STATUS_LABELS, type TaskStatus } from "@/lib/taskflow";

interface BadgeProps {
  status: TaskStatus;
}

const statusClasses: Record<TaskStatus, string> = {
  TODO: "bg-slate-100 text-slate-800",
  IN_PROGRESS: "bg-amber-100 text-amber-900",
  COMPLETED: "bg-emerald-100 text-emerald-900",
};

export function Badge({ status }: BadgeProps) {
  return (
    <span
      className={`inline-flex min-h-6 items-center rounded-md px-2 text-xs font-medium ${statusClasses[status]}`}
    >
      {TASK_STATUS_LABELS[status]}
    </span>
  );
}
