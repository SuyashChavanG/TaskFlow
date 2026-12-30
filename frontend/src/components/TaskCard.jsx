
import { Pencil, Trash2, CalendarDays } from "lucide-react";

function TaskCard({ task, onEdit, onDelete }) {
  const statusColors = {
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    "In Progress": "bg-blue-50 text-blue-700 border-blue-200",
    Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  };

  const priorityColors = {
    Low: "text-emerald-600 bg-emerald-50",
    Medium: "text-amber-600 bg-amber-50",
    High: "text-red-600 bg-red-50",
  };

  return (
    <div className="task-card">
      {/* Task Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="break-words text-lg font-semibold text-slate-900">
            {task.title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            {task.description || "No description provided."}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex shrink-0 gap-1">
          <button
            onClick={() => onEdit(task)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
            title="Edit task"
            aria-label="Edit task"
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={() => onDelete(task._id)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
            title="Delete task"
            aria-label="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Task Information */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${
            statusColors[task.status] || "border-slate-200 bg-slate-50 text-slate-600"
          }`}
        >
          {task.status}
        </span>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            priorityColors[task.priority] || "bg-slate-50 text-slate-600"
          }`}
        >
          {task.priority} Priority
        </span>

        {task.dueDate && (
          <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
            <CalendarDays size={15} />
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
