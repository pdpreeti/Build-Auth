"use client";

import { useEffect, useMemo, useState } from "react";

const emptyTask = { title: "", description: "", status: "todo" };

async function api(path, options = {}, token = "") {
  const response = await fetch(`/api/v1${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  if (response.status === 204) {
    return { success: true, data: null };
  }

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload?.error?.message || "Request failed");
  }

  return payload;
}

export default function AssignmentDashboardClient() {
  const [mode, setMode] = useState("login");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "admin@example.com",
    password: "password123",
    role: "admin",
  });
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [taskForm, setTaskForm] = useState(emptyTask);
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const isAuthed = Boolean(token && user);
  const statusCounts = useMemo(
    () =>
      tasks.reduce(
        (counts, task) => ({
          ...counts,
          [task.status]: (counts[task.status] || 0) + 1,
        }),
        {}
      ),
    [tasks]
  );

  async function loadTasks(currentToken = token) {
    const payload = await api("/tasks", {}, currentToken);
    setTasks(payload.data.tasks);
  }

  useEffect(() => {
    async function restoreSession() {
      const savedToken = window.localStorage.getItem("assignment_token");

      if (!savedToken) {
        return;
      }

      try {
        const [profilePayload, tasksPayload] = await Promise.all([
          api("/auth/me", {}, savedToken),
          api("/tasks", {}, savedToken),
        ]);
        setToken(savedToken);
        setUser(profilePayload.data.user);
        setTasks(tasksPayload.data.tasks);
      } catch {
        window.localStorage.removeItem("assignment_token");
      }
    }

    restoreSession();
  }, []);

  async function submitAuth(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const path = mode === "register" ? "/auth/register" : "/auth/login";
      const body =
        mode === "register"
          ? authForm
          : { email: authForm.email, password: authForm.password };
      const payload = await api(path, {
        method: "POST",
        body: JSON.stringify(body),
      });

      setToken(payload.data.token);
      setUser(payload.data.user);
      window.localStorage.setItem("assignment_token", payload.data.token);
      setMessage(`${mode === "register" ? "Registered" : "Logged in"} successfully.`);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function submitTask(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const path = editingId ? `/tasks/${editingId}` : "/tasks";
      const payload = await api(
        path,
        {
          method: editingId ? "PUT" : "POST",
          body: JSON.stringify(taskForm),
        },
        token
      );

      if (editingId) {
        setTasks((items) =>
          items.map((task) => (task.id === editingId ? payload.data.task : task))
        );
      } else {
        setTasks((items) => [payload.data.task, ...items]);
      }

      setEditingId("");
      setTaskForm(emptyTask);
      setMessage(editingId ? "Task updated." : "Task created.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteTask(id) {
    setBusy(true);
    setMessage("");

    try {
      await api(`/tasks/${id}`, { method: "DELETE" }, token);
      setTasks((items) => items.filter((task) => task.id !== id));
      setMessage("Task deleted.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  function startEdit(task) {
    setEditingId(task.id);
    setTaskForm({
      title: task.title,
      description: task.description,
      status: task.status,
    });
  }

  function logout() {
    setToken("");
    setUser(null);
    setTasks([]);
    window.localStorage.removeItem("assignment_token");
    setMessage("Logged out.");
  }

  return (
    <main className="flex-1 bg-slate-50">
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[360px_1fr] lg:px-8">
        <div className="space-y-6">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-semibold text-slate-950">
                  REST API Demo
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Auth, roles, JWT, and task CRUD.
                </p>
              </div>
              {isAuthed && (
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700"
                >
                  Logout
                </button>
              )}
            </div>

            {!isAuthed ? (
              <form onSubmit={submitAuth} className="space-y-4">
                <div className="grid grid-cols-2 rounded-md bg-slate-100 p-1 text-sm font-medium">
                  <button
                    type="button"
                    onClick={() => setMode("login")}
                    className={`rounded px-3 py-2 ${mode === "login" ? "bg-white text-slate-950 shadow-sm" : "text-slate-600"}`}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("register")}
                    className={`rounded px-3 py-2 ${mode === "register" ? "bg-white text-slate-950 shadow-sm" : "text-slate-600"}`}
                  >
                    Register
                  </button>
                </div>

                {mode === "register" && (
                  <>
                    <label className="block text-sm font-medium text-slate-700">
                      Name
                      <input
                        value={authForm.name}
                        onChange={(event) =>
                          setAuthForm({ ...authForm, name: event.target.value })
                        }
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-emerald-600"
                        placeholder="Aarav Sharma"
                      />
                    </label>
                    <label className="block text-sm font-medium text-slate-700">
                      Role
                      <select
                        value={authForm.role}
                        onChange={(event) =>
                          setAuthForm({ ...authForm, role: event.target.value })
                        }
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-emerald-600"
                      >
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                      </select>
                    </label>
                  </>
                )}

                <label className="block text-sm font-medium text-slate-700">
                  Email
                  <input
                    value={authForm.email}
                    onChange={(event) =>
                      setAuthForm({ ...authForm, email: event.target.value })
                    }
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-emerald-600"
                    type="email"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  Password
                  <input
                    value={authForm.password}
                    onChange={(event) =>
                      setAuthForm({ ...authForm, password: event.target.value })
                    }
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-emerald-600"
                    type="password"
                  />
                </label>
                <button
                  disabled={busy}
                  className="w-full rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {busy ? "Working..." : mode === "register" ? "Create account" : "Login"}
                </button>
              </form>
            ) : (
              <div className="space-y-3 text-sm text-slate-700">
                <p>
                  Signed in as <span className="font-semibold">{user.name}</span>
                </p>
                <p>
                  Role:{" "}
                  <span className="rounded bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-800">
                    {user.role}
                  </span>
                </p>
                <p className="break-all rounded-md bg-slate-100 p-3 font-mono text-xs">
                  {token}
                </p>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-950">API Docs</h2>
            <p className="mt-2 text-sm text-slate-600">
              OpenAPI JSON is available at{" "}
              <a className="font-medium text-emerald-700" href="/api/v1/docs">
                /api/v1/docs
              </a>
              .
            </p>
          </div>

          {message && (
            <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-800 shadow-sm">
              {message}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-3">
            {["todo", "in-progress", "done"].map((status) => (
              <div
                key={status}
                className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase text-slate-500">
                  {status}
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">
                  {statusCounts[status] || 0}
                </p>
              </div>
            ))}
          </div>

          <form
            onSubmit={submitTask}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-base font-semibold text-slate-950">
              {editingId ? "Edit task" : "Create task"}
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">
                Title
                <input
                  disabled={!isAuthed}
                  value={taskForm.title}
                  onChange={(event) =>
                    setTaskForm({ ...taskForm, title: event.target.value })
                  }
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-emerald-600 disabled:bg-slate-100"
                  placeholder="Review API docs"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Status
                <select
                  disabled={!isAuthed}
                  value={taskForm.status}
                  onChange={(event) =>
                    setTaskForm({ ...taskForm, status: event.target.value })
                  }
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-emerald-600 disabled:bg-slate-100"
                >
                  <option value="todo">Todo</option>
                  <option value="in-progress">In progress</option>
                  <option value="done">Done</option>
                </select>
              </label>
              <label className="block text-sm font-medium text-slate-700 md:col-span-2">
                Description
                <textarea
                  disabled={!isAuthed}
                  value={taskForm.description}
                  onChange={(event) =>
                    setTaskForm({ ...taskForm, description: event.target.value })
                  }
                  className="mt-1 min-h-24 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-emerald-600 disabled:bg-slate-100"
                  placeholder="Add details for the task"
                />
              </label>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                disabled={!isAuthed || busy}
                className="rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
              >
                {editingId ? "Save task" : "Create task"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId("");
                    setTaskForm(emptyTask);
                  }}
                  className="rounded-md border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-5">
              <h2 className="text-base font-semibold text-slate-950">
                Protected Tasks
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Users see their own tasks; admins can see and manage all tasks.
              </p>
            </div>
            <div className="divide-y divide-slate-200">
              {tasks.length === 0 ? (
                <p className="p-5 text-sm text-slate-600">
                  {isAuthed ? "No tasks yet." : "Login to load tasks."}
                </p>
              ) : (
                tasks.map((task) => (
                  <article key={task.id} className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-slate-950">
                          {task.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">
                          {task.description || "No description"}
                        </p>
                      </div>
                      <span className="rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">
                        {task.status}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(task)}
                        className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        className="rounded-md border border-red-200 px-3 py-2 text-sm font-medium text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
