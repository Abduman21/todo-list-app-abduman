import React from 'react';

export const Footer = ({ completedTasks, totalTasks }) => {
  const remainingTasks = Math.max(totalTasks - completedTasks, 0);
  return (
    
    <div className="stats">
      <span>Total tasks: {totalTasks}</span>
      <span>Completed: {completedTasks}</span>
      <span>Remaining: {remainingTasks}</span>
      <div className="footer ">

       <p>&copy; 2025 My Website. All rights reserved.</p>
      </div>
      
    </div>
    
      
  );
};