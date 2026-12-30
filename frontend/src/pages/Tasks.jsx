
import { useCallback, useEffect, useState } from "react";
import { Plus, Search, X, ListTodo } from "lucide-react";

import api from "../api/axios";
import Sidebar from "../components/Sidebar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch tasks from backend
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = {};

      if (search.trim()) params.search = search.trim();
      if (status) params.status = status;
      if (priority) params.priority = priority;

      const response = await api.get("/tasks", { params });

      const data = response.data.tasks;
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  }, [search, status, priority]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Create or update task
  const handleSubmit = async (formData) => {
    setSaving(true);
    setError("");

    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, formData);
      } else {
        await api.post("/tasks", formData);
      }

      setShowForm(false);
      setEditingTask(null);
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task.");
    } finally {
      setSaving(false);
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    setError("");

    try {
      await api.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    }
  };

  // Close form
  const handleCancel = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <main className="page-container">

        {/* Header */}
        <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Workspace
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              My Tasks
            </h1>

            <p className="mt-2 text-slate-500">
              Manage, organize and track your daily activities.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingTask(null);
              setShowForm(true);
            }}
            className="btn-primary"
          >
            <Plus size={19} />
            New Task
          </button>
        </div>

        {/* Search and Filters */}
        <div className="mb-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Search size={18} className="text-slate-500" />
            <h2 className="font-semibold text-slate-800">
              Search and Filter
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
                className={`${inputClass} pl-10`}
              />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className={inputClass}
            >
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className={inputClass}
            >
              <option value="">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Task Form */}
        {showForm && (
          <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingTask ? "Edit Task" : "Create New Task"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Add the details of your task below.
                </p>
              </div>

              <button
                onClick={handleCancel}
                aria-label="Close form"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={21} />
              </button>
            </div>

            <TaskForm
              task={editingTask}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              loading={saving}
            />
          </div>
        )}

        {/* Task List Header */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ListTodo size={20} className="text-blue-600" />

            <h2 className="text-lg font-bold text-slate-900">
              All Tasks
            </h2>

            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-600">
              {tasks.length}
            </span>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
            <p className="font-medium text-slate-500">
              Loading your tasks...
            </p>
          </div>
        ) : tasks.length === 0 ? (

          /* Empty State */
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
              <ListTodo size={27} className="text-blue-600" />
            </div>

            <h2 className="text-lg font-bold text-slate-900">
              No tasks found
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
              Start organizing your work by creating a new task, or adjust your search and filters.
            </p>

            <button
              onClick={() => {
                setEditingTask(null);
                setShowForm(true);
              }}
              className="btn-primary mt-6"
            >
              <Plus size={18} />
              Create Your First Task
            </button>
          </div>
        ) : (

          /* Task Cards */
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

      </main>
    </div>
  );
}

export default Tasks;
