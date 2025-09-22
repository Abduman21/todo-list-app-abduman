import React from 'react';

export const About = () => {
  return (
    <section style={{ margin: '16px auto', maxWidth: 900, background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <h3 style={{ marginTop: 0 }}>About</h3>
      <p style={{ margin: 0, lineHeight: 1.7 }}>
        This Todo List App helps you plan, track, and complete daily tasks with a clean and interactive UI.
        It supports adding detailed tasks, filtering, searching, and marking tasks as complete.
      </p>
      <p style={{ margin: '8px 0 0 0', lineHeight: 1.7 }}>
        Built by <strong>Abdulmalik</strong>, a full‑stack developer.
      </p>
    </section>
  );
};


