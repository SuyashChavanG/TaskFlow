
import { useEffect, useState } from "react";
import { CalendarDays, FileText, Flag, ListChecks } from "lucide-react";

const initialForm = {
  title: "",
  description: "",
  status: "Pending",
  priority: "Medium",
  dueDate: "",
};

function TaskForm({ task, onSubmit, onCancel, loading }) {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "Pending",
        priority: task.priority || "Medium",
        dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
      });
    } else {
      setFormData(initialForm);
    }
  }, [task]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      dueDate: formData.dueDate || null,
    });
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Task Title */}
      <div>
        <label className="form-label">Task Title *</label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Complete project documentation"
          required
          maxLength={100}
          className={inputClass}
        />
      </div>

      {/* Description */}
      <div>
        <label className="form-label">
          <span className="flex items-center gap-2">
            <FileText size={15} />
            Description
          </span>
        </label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Add details about your task..."
          rows={4}
          className={`${inputClass} resize-y`}
        />
      </div>

      {/* Status and Priority */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        <div>
          <label className="form-label">
            <span className="flex items-center gap-2">
              <ListChecks size={15} />
              Status
            </span>
          </label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div>
          <label className="form-label">
            <span className="flex items-center gap-2">
              <Flag size={15} />
              Priority
            </span>
          </label>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>

      {/* Due Date */}
      <div>
        <label className="form-label">
          <span className="flex items-center gap-2">
            <CalendarDays size={15} />
            Due Date
          </span>
        </label>

        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">

        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="btn-secondary"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary"
        >
          {loading
            ? "Saving..."
            : task
              ? "Update Task"
              : "Create Task"}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
