import React from "react";

function TodoItem({ task, toggleComplete, deleteTask }) {
  return (
    <li className="task-item">
      <span
        onClick={() => toggleComplete(task.id)}
        className={task.completed ? "completed" : ""}
      >
        {task.text}
      </span>
      <button onClick={() => deleteTask(task.id)} className="delete-btn">
        ❌
      </button>
    </li>
  );
}

export default TodoItem;
