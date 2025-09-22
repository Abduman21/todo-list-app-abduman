import React, { useState } from 'react';
import './Filter.css'
       export const Filter = ({ onFilterChange }) => {
  const [filter, setFilter] = useState('all');

  const   handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    onFilterChange(newFilter);
  };

  return (
    <div className="mb-4">
      <label className="mr-2 text-gray-700">Filter Tasks:</label>
      <select
        className="p-2 border rounded-md"
        value={filter}
        onChange={(e) => handleFilterChange(e.target.value)}
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="in-progress">In Progress</option>
        <option value="uncompleted">Uncompleted</option>
      </select>
    </div>
  );
};

 