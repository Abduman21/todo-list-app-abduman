import React, { useState } from "react";
import { Header } from "./header.js";
import { Form } from "./form.js";
import { TaskList } from "./tasklist.js";
import { useTodoFunctions } from "./otherfunctionality.js";
import { Footer } from "./footer.js";
import "./Header.css";
import "./Filter.css";

export const TodoList = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {
    tasks,
    addTask,
    toggleComplete,
    editTask,
    deleteTask,
    handleFilterChange,
    getFilteredTasks,
    completedTasks,
    searchQuery,
    setSearchQuery,
    setTaskCompleted,
  } = useTodoFunctions();

  return (
    <>
      {/* Tips and About moved to separate pages; header is rendered globally */}
      <Form
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAdd={addTask}
        onFilterChange={handleFilterChange}
      />
      <TaskList
        tasks={getFilteredTasks()}
        toggleComplete={toggleComplete}
        setTaskCompleted={setTaskCompleted}
        editTask={editTask}
        deleteTask={deleteTask}
      />
      <Footer completedTasks={completedTasks} totalTasks={tasks.length} />
    </>
  );
};
