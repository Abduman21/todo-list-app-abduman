import React from "react";
import { Form } from "./form.js";
import { TaskList } from "./tasklist.js";
import { useTodoFunctions } from "./otherfunctionality.js";
import { Footer } from "./footer.js";
import "./Filter.css";

export const TodoList = () => {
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