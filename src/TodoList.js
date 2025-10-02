import React from "react";

function TodoList({ tasks, completeTask, deleteTask, type }) {
  if (tasks.length === 0) {
    return <p className="empty-text">No tasks here</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className="task-item">
          <span
            className={
              type === "completed"
                ? "completed"
                : type === "deleted"
                ? "deleted"
                : ""
            }
          >
            {task.text}
          </span>

          {type === "active" && (
            <div className="btn-group">
              <button
                onClick={() => completeTask(task.id)}
                className="complete-btn"
              >
                Complete
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
