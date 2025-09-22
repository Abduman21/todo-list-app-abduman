import React from "react";

export const TaskList = ({ tasks, toggleComplete, editTask, deleteTask }) => {
  // Helper function to get the appropriate icon based on task status
  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return (
          <i className="fas fa-check-circle status-icon completed-icon">✔️</i>
        );
      case "in-progress":
        return <i className="fas fa-clock status-icon in-progress-icon">❔</i>;
      case "uncompleted":
        return <i className="fas fa-circle status-icon uncompleted-icon"></i>;
      default:
        return <i className="fas fa-circle status-icon uncompleted-icon"></i>;
    }
  };

  return (
    <div className="todo-app">
      {tasks.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-clipboard-list"></i>
          <h3>No tasks yet</h3>
          <p>Add a task to get started</p>
        </div>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <div className="task-content">
                <button
                  className="status-btn"
                  onClick={() => toggleComplete(task.id)}
                  aria-label={`Toggle status for ${task.text}`}
                >
                  {getStatusIcon(task.status)}
                </button>
                <span
                  className={`task-text ${
                    task.status === "completed" ? "completed" : ""
                  }`}
                >
                  {task.text}
                </span>
              </div>
              <div className="task-actions">
                <button
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 12px",
                    backgroundColor: "#5faefcff", // Bootstrap blue
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "500",
                    transition: "background-color 0.3s ease",
                  }}
                  className="edit-btn"
                  onClick={() => editTask(task.id)}
                  aria-label={`Edit ${task.text}`}
                >
                  <i className="fa-solid fa-pen"></i>
                </button>
                <button
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 12px",
                    backgroundColor: "#f32715ff", // Bootstrap blue
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "500",
                    transition: "background-color 0.3s ease",
                  }}
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete ${task.text}`}
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
