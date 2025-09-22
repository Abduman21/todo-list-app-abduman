import React from 'react';

export const Tips = () => {
  return (
    <section style={{ margin: '16px auto', maxWidth: 900, background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <h3 style={{ marginTop: 0 }}>Tips for Using the Todo List App 📝✨</h3>
      <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
        <li><strong>Add Clear Tasks</strong> – Write short and specific tasks so they’re easy to understand.</li>
        <li><strong>Prioritize</strong> – Use tags or mark important tasks first to stay focused.</li>
        <li><strong>Stay Organized</strong> – Group related tasks together (e.g., Work, School, Personal).</li>
        <li><strong>Edit or Update</strong> – If your plan changes, simply edit the task instead of creating a new one.</li>
        <li><strong>Mark as Complete</strong> – Don’t forget to tick off tasks when finished for a sense of achievement.</li>
        <li><strong>Delete Unnecessary Tasks</strong> – Keep your list neat by removing irrelevant tasks.</li>
        <li><strong>Consistency</strong> – Check your list daily to build a productive routine.</li>
      </ul>
    </section>
  );
};


