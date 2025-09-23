import React, { useRef, useState } from 'react';
import { Filter } from './filter.js';

export const Form = ({ searchQuery, setSearchQuery, onAdd, onFilterChange }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [searchError, setSearchError] = useState("");
  const [addError, setAddError] = useState("");
  const titleInputRef = useRef(null);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setTitle("");
    setDescription("");
    setAddError("");
  };

  const handleAdd = () => {
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    if (!trimmedTitle) {
      setAddError('Please enter a task title');
      if (titleInputRef.current) {
        titleInputRef.current.focus();
      }
      return;
    }
    onAdd(trimmedTitle, trimmedDescription);
    closeModal();
  };

  return (
    <div className="todo-app">
      <div className="TodoForm" style={{ display: 'flex', gap: '10px', alignItems: 'center', width: '100%', flexWrap: 'nowrap' }}>
        <div style={{ position: 'relative', flex: '1 1 auto', minWidth: 0, overflow: 'hidden' }}>
          <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280' }}>
            <i className="fas fa-search"></i>
          </span>
          <input
            type="text"
            className="Todo-input"
            placeholder="Search by title or description..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); if (e.target.value.trim()) setSearchError(""); }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                if (!searchQuery.trim()) {
                  e.preventDefault();
                  setSearchError('Please enter something');
                } else {
                  setSearchError("");
                }
              }
            }}
            style={{
              height: '44px',
              padding: '0 14px 0 36px',
              border: '1px solid #d0d7de',
              borderRadius: '10px',
              outline: 'none',
              width: '100%',
              fontSize: '14px'
            }}
          />
          {searchError ? (
            <div style={{ color: '#dc2626', fontSize: 12, marginTop: 6 }}>Please enter something</div>
          ) : null}
        </div>
        <button
          type="button"
          className="Todo-btn"
          onClick={openModal}
          aria-label="Add task"
          style={{
            height: '44px',
            width: '48px',
            padding: 0,
            borderRadius: '10px',
            border: 'none',
            background: 'linear-gradient(135deg, #5faefc, #3e8ef7)',
            color: '#fff',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 4px 10px rgba(62, 142, 247, 0.35)',
            flex: '0 0 auto',
            whiteSpace: 'nowrap',
            zIndex: 1
          }}
        >
          <i className="fas fa-plus"></i>
        </button>
      </div>
      <Filter onFilterChange={onFilterChange} />

      {isModalOpen && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="modal" style={{ background: '#fff', padding: '16px', borderRadius: '8px', width: 'min(480px, 90vw)' }}>
            <h3 style={{ marginTop: 0 }}>Add Task</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => { setTitle(e.target.value); if (e.target.value.trim()) setAddError(""); }}
                ref={titleInputRef}
                style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '6px' }}
              />
              {addError ? (
                <div style={{ color: '#dc2626', fontSize: 12 }}>Please enter a task title</div>
              ) : null}
              <textarea
                placeholder="Task description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '6px', resize: 'vertical' }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
              <button type="button" onClick={closeModal} style={{ padding: '8px 12px' }}>Cancel</button>
              <button type="button" onClick={handleAdd} style={{ padding: '8px 12px', background: '#5faefc', color: '#fff', border: 'none', borderRadius: '6px' }}>Add</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};