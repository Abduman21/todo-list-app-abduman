import { useState } from 'react';

export const useTodoFunctions = () => {
  const [tasks, setTasks] = useState([]);
  const [taskId, setTaskId] = useState(0);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Add a new task
  const addTask = (title, description) => {
    const newTask = {
      id: taskId,
      title: String(title || '').trim(),
      description: String(description || '').trim(),
      status: 'uncompleted',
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

  // Directly set task to completed/uncompleted via checkbox
  const setTaskCompleted = (id, isCompleted) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, status: isCompleted ? 'completed' : 'uncompleted' } : task))
    );
  };

  // Update a task with new fields
  const updateTask = (id, updates) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Filter tasks
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const getFilteredTasks = () => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesSearch = (task) => {
      if (!normalizedQuery) return true;
      const title = (task.title || '').toLowerCase();
      const description = (task.description || '').toLowerCase();
      return title.includes(normalizedQuery) || description.includes(normalizedQuery);
    };
    let statusFiltered = tasks;
    switch (filter) {
      case 'completed':
        statusFiltered = tasks.filter((task) => task.status === 'completed');
        break;
      case 'in-progress':
        statusFiltered = tasks.filter((task) => task.status === 'in-progress');
        break;
      case 'uncompleted':
        statusFiltered = tasks.filter((task) => task.status === 'uncompleted');
        break;
      case 'all':
      default:
        statusFiltered = tasks;
    }
    return statusFiltered.filter(matchesSearch);
  };

  // Task statistics
  const completedTasks = tasks.filter((task) => task.status === 'completed').length;
  const uncompletedTasks = tasks.filter((task) => task.status === 'uncompleted').length;
  const allTasks = tasks.length;
  return {
    tasks,
    addTask,
    toggleComplete,
    setTaskCompleted,
    editTask: updateTask, // backward-compatible alias
    updateTask,
    deleteTask,
    handleFilterChange,
    getFilteredTasks,
    completedTasks,
    uncompletedTasks,
    allTasks,
    searchQuery,
    setSearchQuery,
  };
};