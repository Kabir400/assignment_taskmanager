"use client";

import { useEffect, useState } from "react";
import Navbar from "../_components/Navbar";
import AdminTaskCard from "./_components/AdminTaskCard";
import Loader from "../_components/Loader";
import EmptyState from "../_components/EmptyState";

export default function AdminPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userRole, setUserRole] = useState("user");

  useEffect(() => {
    fetchAllTasks();
  }, []);

  const fetchAllTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        window.location.href = "/login";
        return;
      }

      const response = await fetch("http://localhost:5000/api/v1/admin/all", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401) {
        // Unauthorized - redirect to login
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
      }

      if (response.status === 403) {
        // Forbidden - not admin
        setError("Access denied. Admin privileges required.");
        return;
      }

      if (data.success) {
        setTasks(data.data.tasks || []);
        setUserRole(data.data.role || "user");
      } else {
        setError(data.message || "Failed to fetch tasks");
      }
    } catch (err) {
      setError("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar showAdminPanel={userRole === "admin"} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
            Admin Panel
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            View all tasks created by all users
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        )}

        {loading ? (
          <Loader />
        ) : tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
              Total Tasks: <span className="font-semibold text-gray-800 dark:text-gray-200">{tasks.length}</span>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tasks.map((task) => (
                <AdminTaskCard key={task._id} task={task} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
