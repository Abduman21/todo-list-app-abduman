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
    inputValue,
    setInputValue,
    addTask,
    toggleComplete,
    editTask,
    deleteTask,
    handleFilterChange,
    getFilteredTasks,
    completedTasks,
  } = useTodoFunctions();

  const handleSubmit = (e) => {
    e.preventDefault();
    const taskText = inputValue.trim();
    if (taskText) {
      addTask(taskText);
      setInputValue("");
    }
  };

  return (
    <>
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <Form
        inputValue={inputValue}
        setInputValue={setInputValue}
        handleSubmit={handleSubmit}
        onFilterChange={handleFilterChange}
      />
      <TaskList
        tasks={getFilteredTasks()}
        toggleComplete={toggleComplete}
        editTask={editTask}
        deleteTask={deleteTask}
      />
      <Footer completedTasks={completedTasks} totalTasks={tasks.length} />
    </>
  );
};
