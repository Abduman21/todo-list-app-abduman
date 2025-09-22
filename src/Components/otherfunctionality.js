import { useState } from 'react';

export const useTodoFunctions = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [taskId, setTaskId] = useState(0);
  const [filter, setFilter] = useState("all");

  // Add a new task
  const addTask = (text) => {
    const newTask = {
      id: taskId,
      text: text,
      status: 'uncompleted', // Default status
    };
    setTasks([...tasks, newTask]);
    setTaskId(taskId + 1);
  };

  // Toggle task status: uncompleted -> in-progress -> completed -> uncompleted
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          const nextStatus =
            task.status === 'uncompleted'
              ? 'in-progress'
              : task.status === 'in-progress'
              ? 'completed'
              : 'uncompleted';
          return { ...task, status: nextStatus };
        }
        return task;
      })
    );
  };

  // Edit a task
  const editTask = (id) => {
    const task = tasks.find((task) => task.id === id);
    const newText = prompt("Edit your task:", task.text);
    if (newText !== null && newText.trim() !== "") {
      setTasks(
        tasks.map((task) => {
          if (task.id === id) {
            return { ...task, text: newText.trim() };
          }
          return task;
        })
      );
    }
  };

  // Delete a task
  const deleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  // Filter tasks
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const getFilteredTasks = () => {
    switch (filter) {
      case 'completed':
        return tasks.filter((task) => task.status === 'completed');
      case 'in-progress':
        return tasks.filter((task) => task.status === 'in-progress');
      case 'uncompleted':
        return tasks.filter((task) => task.status === 'uncompleted');
      case 'all':
      default:
        return tasks;
    }
  };

  // Task statistics
  const completedTasks = tasks.filter((task) => task.status === 'completed').length;
  const uncompletedTasks = tasks.filter((task) => task.status === 'uncompletedTasks').length
const allTasks = tasks.filter((task) => task.status === 'allTasks').length
  return {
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
    uncompletedTasks,
  
    allTasks,
  };
};