import React, { useState } from "react";

export const TaskList = ({
  tasks,
  toggleComplete,
  editTask,
  deleteTask,
  setTaskCompleted,
}) => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [activeTaskId, setActiveTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const openEdit = (task) => {
    setActiveTaskId(task.id);
    setEditTitle(task.title || task.text || "");
    setEditDescription(task.description || "");
    setIsEditOpen(true);
  };

  const closeEdit = () => {
    setIsEditOpen(false);
    setActiveTaskId(null);
    setEditTitle("");
    setEditDescription("");
  };

  const submitEdit = () => {
    if (activeTaskId == null) return;
    const titleTrimmed = editTitle.trim();
    const descriptionTrimmed = editDescription.trim();
    if (!titleTrimmed && !descriptionTrimmed) return;
    editTask(activeTaskId, {
      title: titleTrimmed,
      description: descriptionTrimmed,
    });
    closeEdit();
  };

  const openDelete = (taskId) => {
    setActiveTaskId(taskId);
    setIsDeleteOpen(true);
  };

  const closeDelete = () => {
    setIsDeleteOpen(false);
    setActiveTaskId(null);
  };

  const confirmDelete = () => {
    if (activeTaskId == null) return;
    deleteTask(activeTaskId);
    closeDelete();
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
        <ul
          className="task-list"
          style={{ display: "grid", gridTemplateColumns: "1fr", gap: "10px" }}
        >
          {tasks.map((task) => (
            <li
              key={task.id}
              className="task-item"
              style={{
                listStyle: "none",
                background: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                padding: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
              }}
            >
              <div
                className="task-content"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "10px",
                  flex: 1,
                }}
              >
                <input
                  type="checkbox"
                  checked={task.status === "completed"}
                  onChange={(e) => setTaskCompleted(task.id, e.target.checked)}
                  aria-label={`Toggle status for ${task.title || task.text}`}
                  style={{
                    width: 18,
                    height: 18,
                    marginTop: 2,
                    cursor: "pointer",
                  }}
                />
                <div
                  className={`task-text ${
                    task.status === "completed" ? "completed" : ""
                  }`}
                >
                  <div
                    style={{
                      fontWeight: 600,
                      textDecoration:
                        task.status === "completed" ? "line-through" : "none",
                    }}
                  >
                    {task.title || task.text}
                  </div>
                  {task.description ? (
                    <div style={{ fontSize: "0.9em", color: "#555" }}>
                      {task.description}
                    </div>
                  ) : null}
                </div>
              </div>
              <div
                className="task-actions"
                style={{ display: "flex", gap: "8px" }}
              >
                <button
                  style={{
                    width: 44,
                    height: 44,
                    background: "linear-gradient(135deg, #5faefc, #3e8ef7)",
                    color: "#fff",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 10px rgba(62, 142, 247, 0.25)",
                  }}
                  className="edit-btn"
                  onClick={() => openEdit(task)}
                  aria-label={`Edit ${task.title || task.text}`}
                >
                  <i className="fa-solid fa-pen"></i>
                </button>
                <button
                  style={{
                    width: 44,
                    height: 44,
                    background: "#f32715",
                    color: "#fff",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 10px rgba(243, 39, 21, 0.25)",
                  }}
                  className="delete-btn"
                  onClick={() => openDelete(task.id)}
                  aria-label={`Delete ${task.title || task.text}`}
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {isEditOpen && (
        <div
          className="modal-overlay"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            className="modal"
            style={{
              background: "#fff",
              padding: "16px",
              borderRadius: "8px",
              width: "min(480px, 90vw)",
            }}
          >
            <h3 style={{ marginTop: 0 }}>Edit Task</h3>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <input
                type="text"
                placeholder="Task title"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                style={{
                  padding: "8px",
                  border: "1px solid #ccc",
                  borderRadius: "6px",
                }}
              />
              <textarea
                placeholder="Task description (optional)"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={4}
                style={{
                  padding: "8px",
                  border: "1px solid #ccc",
                  borderRadius: "6px",
                  resize: "vertical",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "8px",
                marginTop: "12px",
              }}
            >
              <button
                type="button"
                onClick={closeEdit}
                style={{ padding: "8px 12px" }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={submitEdit}
                style={{
                  padding: "8px 12px",
                  background: "#5faefc",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleteOpen && (
        <div
          className="modal-overlay"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            className="modal"
            style={{
              background: "#fff",
              padding: "16px",
              borderRadius: "8px",
              width: "min(420px, 90vw)",
            }}
          >
            <h3 style={{ marginTop: 0 }}>Delete Task</h3>
            <p>Are you sure you want to delete this task?</p>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "8px",
                marginTop: "12px",
              }}
            >
              <button
                type="button"
                onClick={closeDelete}
                style={{ padding: "8px 12px" }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                style={{
                  padding: "8px 12px",
                  background: "#f32715",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
