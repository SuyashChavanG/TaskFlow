
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ListTodo,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/tasks/stats");
        const data = response.data.stats || response.data;

        setStats({
          total: data.total || 0,
          pending: data.pending || 0,
          inProgress: data.inProgress || 0,
          completed: data.completed || 0,
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    {
      title: "Total Tasks",
      value: stats.total,
      icon: ListTodo,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: TrendingUp,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "Completed",
      value: stats.completed,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <main className="page-container">
        <header className="mb-9">
          <p className="text-sm font-medium text-blue-600">
            WORKSPACE OVERVIEW
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {user?.name || "User"}!
          </h1>

          <p className="mt-2 text-slate-500">
            Here's an overview of your productivity today.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(({ title, value, icon: Icon, color }) => (
            <div key={title} className="stat-card">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {title}
                </p>

                <div className={`rounded-xl p-3 ${color}`}>
                  <Icon size={22} />
                </div>
              </div>

              <h2 className="mt-5 text-3xl font-bold text-slate-900">
                {value}
              </h2>
            </div>
          ))}
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Stay productive
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Keep your work organized and make progress every day.
              </p>
            </div>

            <Link to="/tasks" className="btn-primary">
              <ListTodo size={18} />
              Manage Tasks
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
