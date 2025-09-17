// src/App.jsx
import React, {useState, useEffect} from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() =>{
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = task.trim();
    if(!text) return;
    const newTask ={
      id: Date.now(),
      text,
      completed: false
    };
    setTasks((prev) => [...prev, newTask]);
    setTask("");
  }
    const toggleComplete = (id) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? {...t, completed: !t.completed} : t))
    );
    };

    const deleteTask = (id) => {
      setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
    }
  
  return (
    <div
     style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      backgroundColor: "f9f9f9",
    }}>
      <div style={{padding: 20, maxWidth: 600, width: "100%", 
        backgroundColor: "blue", borderRadius: 8, 
        boxShadow: "0 8px 12px,rgba(0,0,0,0.1)"}}>
          <h1>📝 Todo App</h1>
          <form onSubmit={handleSubmit} 
          style={{marginTop: 16, display: "flex", gap: 8}}>
           <input
            type="text" 
             placeholder="Enter a task..."
            value={task} 
            onChange={(e) => 
            setTask(e.target.value)}
          style={{padding: 8, flex: 1}}/>
          <button style={{marginLeft: 8, padding: "8px 12px"}}>Add</button>
          </form>
          <div style={{marginTop: 12}}>
            {tasks.length === 0 ? (
              <p style={{color: "#f0f0f0", fontFamily: "monospace"}}>No Tasks Found</p>
            ) : ( 
               <ul style={{listStyle: "none", paddingLeft: 0, margin: 0}}>
            {tasks.map((t)  => (
              <li 
              key={t.id} 
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 0",
                borderBottom: "1px solid #f0f0f0",
                color: "#fff"
              }}>
                <input type="checkbox"
                checked={t.completed}
                onChange={() => toggleComplete(t.id)}
                aria-label={`Mark &{t.text} complete`}/>
                <span 
                style={{
                  textDecoration: t.completed ? "line-through" : "none",
                  opacity: t.completed ? 0.6 : 1
                }}>
                  {t.text}
                </span>
                <button style={{alignSelf: "flex-end"}} onClick={() => deleteTask(t.id)} aria-label="Delete-Task">
                  ✖
                </button>
              </li>
              ))}
              {tasks.length > 0 && (
               <button
               onClick={() => setTasks([])}
               style={{marginTop: 12, padding: "8px 12px", background: "red", color: "#fff", bottom: "none", borderRadius: 4 }}>
                Clear All
               </button>
              )}
          </ul>
            )}
          </div>
        </div>
    </div>
  );
}

export default App;