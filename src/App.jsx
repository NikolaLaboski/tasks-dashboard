// src/App.jsx

import { useEffect, useState } from "react";

// Status options for the board columns
const STATUS_COLUMNS = [
  { id: "todo", label: "New" },
  { id: "in-progress", label: "In Progress" },
  { id: "done", label: "Done" },
];

// Simple priorities we can assign to a task
const PRIORITIES = ["Low", "Medium", "High"];

// Some initial demo tasks so the board doesn't look empty
const INITIAL_TASKS = [
  {
    id: 1,
    title: "Design landing page hero",
    description: "Create a clean hero section with headline and CTA.",
    status: "todo",
    priority: "High",
  },
  {
    id: 2,
    title: "Set up database schema",
    description: "Define tables for users, projects and tasks.",
    status: "in-progress",
    priority: "Medium",
  },
  {
    id: 3,
    title: "Write API documentation",
    description: "Document the main REST endpoints in README.",
    status: "done",
    priority: "Low",
  },
];

// Helper for generating IDs for new tasks
function generateId(tasks) {
  if (tasks.length === 0) return 1;
  return Math.max(...tasks.map((t) => t.id)) + 1;
}

function App() {
  // All tasks stored in state
  const [tasks, setTasks] = useState([]);
  // Controlled form fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("Medium");
  // If editing, we store the task id here; if null -> we are creating
  const [editingId, setEditingId] = useState(null);

  // Load tasks from localStorage on first render, or fallback to demo data
  useEffect(() => {
    const saved = localStorage.getItem("tasks-dashboard");
    if (saved) {
      setTasks(JSON.parse(saved));
    } else {
      setTasks(INITIAL_TASKS);
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks-dashboard", JSON.stringify(tasks));
  }, [tasks]);

  // Reset the task form back to initial state
  function resetForm() {
    setTitle("");
    setDescription("");
    setStatus("todo");
    setPriority("Medium");
    setEditingId(null);
  }

  // Handle form submit for create / update
  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    if (editingId === null) {
      // Create new task
      const newTask = {
        id: generateId(tasks),
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
      };
      setTasks((prev) => [...prev, newTask]);
    } else {
      // Update existing task
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingId
            ? {
                ...task,
                title: title.trim(),
                description: description.trim(),
                status,
                priority,
              }
            : task
        )
      );
    }

    resetForm();
  }

  // Delete a task by id
  function handleDelete(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingId === id) resetForm();
  }

  // Start editing a task – fill the form with its data
  function handleEdit(task) {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description ?? "");
    setStatus(task.status);
    setPriority(task.priority ?? "Medium");
  }

  // Change status quickly from select inside the card
  function handleStatusChange(id, newStatus) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  }

  // Small helper to get color classes for priority badge
  function getPriorityClasses(priority) {
    switch (priority) {
      case "High":
        return "bg-rose-100 text-rose-700 border border-rose-200";
      case "Low":
        return "bg-emerald-100 text-emerald-700 border border-emerald-200";
      default:
        return "bg-amber-100 text-amber-700 border border-amber-200";
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top bar / header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">
              Task<span className="text-indigo-500">Flow</span> Board
            </h1>
            <p className="text-xs md:text-sm text-slate-500">
              Lightweight Trello-style dashboard for tracking tasks.
            </p>
          </div>
          <span className="hidden sm:inline-flex text-xs px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
            React + Tailwind • Frontend only
          </span>
        </div>
      </header>

      {/* Main layout */}
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Task form */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 md:p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold">
              {editingId === null ? "Add new task" : "Edit task"}
            </h2>
            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-slate-500 hover:text-slate-700"
              >
                Cancel edit
              </button>
            )}
          </div>

          <form
            className="grid gap-3 md:grid-cols-2 md:items-start"
            onSubmit={handleSubmit}
          >
            {/* Left side: title + description */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Title
                </label>
                <input
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 bg-white"
                  placeholder="Write a clear task title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Description
                </label>
                <textarea
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm min-h-[70px] resize-y focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 bg-white"
                  placeholder="Optional: add more context or acceptance criteria..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </div>

            {/* Right side: status, priority, actions */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Status
                  </label>
                  <select
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    {STATUS_COLUMNS.map((col) => (
                      <option key={col.id} value={col.id}>
                        {col.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Priority
                  </label>
                  <select
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-medium text-white bg-indigo-500 hover:bg-indigo-600"
                >
                  {editingId === null ? "Add task" : "Save changes"}
                </button>
              </div>
            </div>
          </form>
        </section>

        {/* Columns board */}
        <section className="grid gap-4 md:grid-cols-3">
          {STATUS_COLUMNS.map((column) => (
            <div
              key={column.id}
              className="bg-slate-100 rounded-2xl border border-slate-200 p-3 flex flex-col min-h-[220px]"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {column.label}
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-500">
                  {
                    tasks.filter((task) => task.status === column.id).length
                  }{" "}
                  tasks
                </span>
              </div>

              <div className="space-y-2">
                {tasks
                  .filter((task) => task.status === column.id)
                  .map((task) => (
                    <article
                      key={task.id}
                      className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm flex flex-col gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold">
                          {task.title}
                        </h4>
                        <span
                          className={
                            "text-[10px] px-2 py-0.5 rounded-full font-medium " +
                            getPriorityClasses(task.priority)
                          }
                        >
                          {task.priority}
                        </span>
                      </div>

                      {task.description && (
                        <p className="text-xs text-slate-600 line-clamp-3">
                          {task.description}
                        </p>
                      )}

                      {/* Status select inside card */}
                      <div className="flex items-center justify-between gap-2 mt-1">
                        <select
                          className="text-[11px] rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                          value={task.status}
                          onChange={(e) =>
                            handleStatusChange(task.id, e.target.value)
                          }
                        >
                          {STATUS_COLUMNS.map((col) => (
                            <option key={col.id} value={col.id}>
                              {col.label}
                            </option>
                          ))}
                        </select>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleEdit(task)}
                            className="text-[11px] px-2 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(task.id)}
                            className="text-[11px] px-2 py-1 rounded-md bg-rose-50 hover:bg-rose-100 text-rose-600"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}

                {tasks.filter((task) => task.status === column.id).length ===
                  0 && (
                  <p className="text-[11px] text-slate-500 italic mt-1">
                    No tasks in this column yet.
                  </p>
                )}
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
