import React, { useState, useEffect } from "react";// Pages / components
import { addTask, getTasks, deleteTask } from "../api/api";
import { getUserByEmail, registerUser } from "../api/api";


function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const tasksData = await getTasks(); // userEmail remove pannittu
      setTasks(tasksData); 
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddTask = async () => {
    if (!taskTitle) return;
    try {
      await addTask({ title: taskTitle, description: "", completed: false }); // userEmail remove
      setTaskTitle("");
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="center-container">
      <div className="form-container">
      <h2>Tasks</h2>
      <input 
        placeholder="New Task" 
        value={taskTitle} 
        onChange={e => setTaskTitle(e.target.value)} 
      />
      <button onClick={handleAddTask}>Add</button>
      <ul>
        {tasks.map(task => <li key={task.id}>{task.title}</li>)}
      </ul>
      </div>
    </div>
  );
}

export default Tasks;
