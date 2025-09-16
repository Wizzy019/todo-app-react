// src/App.jsx
import React, {useState} from "react";

function App() {
  const [task, setTask] = useState("");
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
        <div style={{marginTop: 16}}>
          <input type="text" value={task} 
          onChange={(e) => 
            setTask(e.target.value)}
          placeholder="Enter a task" style={{padding: 8, width: "70&"}}/>
          <button style={{marginLeft: 8, padding: "8px 12px"}}>Add</button>
        </div>
        <p style={{marginTop: 13}}>Current task: {task}</p>
        </div>
    </div>
  );
}

export default App;