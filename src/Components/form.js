import React from 'react';
import { Filter } from './filter.js';

export const Form = ({ inputValue, setInputValue, handleSubmit, onFilterChange }) => {
  return (
    <div className="todo-app">
      <form className="TodoForm" onSubmit={handleSubmit}>
        <input
          type="text"
          className="Todo-input"
          placeholder="Enter a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="Todo-btn">
          <i className="fas fa-plus"></i>
        </button>
      </form>
      <Filter onFilterChange={onFilterChange} />
    </div>
  );
};