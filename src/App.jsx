// src/App.jsx
import React, {useState} from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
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
          <form onSubmit={handleSubmit}>
           <input
            type="text" 
             placeholder="Enter a task..."
            value={task} 
            onChange={(e) => 
            setTask(e.target.value)}
          style={{padding: 8, width: "70&"}}/>
          <button style={{marginLeft: 8, padding: "8px 12px"}}>Add</button>
          </form>
          <ul style={{listStyle: "none"}}>
            {tasks.map((t, index)  => (
              <li key={index} style={{color: "#fff"}}>{t}</li>
            ))}
          </ul>
        </div>
    </div>
  );
}

export default App;