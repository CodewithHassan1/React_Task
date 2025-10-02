import React, { useState } from "react";
import TodoList from "./TodoList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  // Add task
  const addTask = () => {
    if (newTask.trim() === "") return;
    const task = { id: Date.now(), text: newTask };
    setTasks([...tasks, task]);
    setNewTask("");
  };

  // Mark as completed
  const completeTask = (id) => {
    const taskToMove = tasks.find((task) => task.id === id);
    setTasks(tasks.filter((task) => task.id !== id));
    setCompletedTasks([...completedTasks, taskToMove]);
  };

  // Delete task
  const deleteTask = (id) => {
    const taskToMove = tasks.find((task) => task.id === id);
    setTasks(tasks.filter((task) => task.id !== id));
    setDeletedTasks([...deletedTasks, taskToMove]);
  };

  return (
    <div className="app">
      <div className="todo-container">
        <h1>To-Do List</h1>

        {/* Input Section */}
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
        </div>

        {/* Active Tasks */}
        <h2>Active Tasks</h2>
        <TodoList
          tasks={tasks}
          completeTask={completeTask}
          deleteTask={deleteTask}
          type="active"
        />

        {/* Completed Tasks */}
        <h2>Completed Tasks</h2>
        <TodoList tasks={completedTasks} type="completed" />

        {/* Deleted Tasks */}
        <h2>Deleted Tasks</h2>
        <TodoList tasks={deletedTasks} type="deleted" />
      </div>
    </div>
  );
}

export default App;
