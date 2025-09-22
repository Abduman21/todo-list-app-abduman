import React from 'react';

export const Footer = ({ completedTasks, totalTasks }) => {
  return (
    
    <div className="stats">
      <span>Total tasks: {totalTasks}</span>
      <span>Completed: {completedTasks}</span>
      <div className="footer ">

       <p>&copy; 2025 My Website. All rights reserved.</p>
      </div>
      
    </div>
    
      
  );
};