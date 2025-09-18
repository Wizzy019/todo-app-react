// src/App.jsx
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

   // 🔑 new state for filter
  const [filter, setFilter] = useState("all"); // all | completed | remaining

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  const handleSubmit = (e) => {
    e.preventDefault();
    const text = task.trim();
    if (!text) return;
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
    setTask("");
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // 🔑 filter tasks before rendering
  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "remaining") return !t.completed;
    return true; // "all"
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const remainingTasks = totalTasks - completedTasks;


  return (
    <div className="app-container">
      <div className="todo-box">
        <h1>📝 Todo App</h1>
        <form onSubmit={handleSubmit} className="todo-form">
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button>Add</button>
        </form>

         {/* 🔑 Task counters */}
        <div>
          <p>Total: {totalTasks}</p>
          <p>Completed: {completedTasks}</p>
          <p>Remaining: {remainingTasks}</p>
        </div>

           {/* 🔑 Filter buttons */}
        <div>
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
          <button onClick={() => setFilter("remaining")}>Remaining</button>
        </div>
        <div className="todo-list">
          {filteredTasks === 0 ? (
            <p>No Tasks Found</p>
          ) : (
            <ul>
              {filteredTasks.map((t) => (
                <li key={t.id}>
                  <input
                    type="checkbox"
                    checked={t.completed}
                    onChange={() => toggleComplete(t.id)}
                  />
                      {editingId === t.id ? (
                    <>
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                      />
                      <button
                        onClick={() => {
                          setTasks((prev) =>
                            prev.map((task) =>
                              task.id === t.id
                                ? { ...task, text: editingText }
                                : task
                            )
                          );
                          setEditingId(null);
                          setEditingText("");
                        }}
                      >
                        💾 Save
                      </button>
                    </>
                  ) : (
                    <span
                      style={{
                        textDecoration: t.completed ? "line-through" : "none",
                        opacity: t.completed ? 0.6 : 1,
                      }}
                    >
                      {t.text}
                    </span>
                  )}

                  <button
                    onClick={() => {
                      setEditingId(t.id);
                      setEditingText(t.text);
                    }}
                  >
                    ✏ Edit
                  </button>
                  <button onClick={() => deleteTask(t.id)} aria-label="Delete Task">
                    ✖
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
