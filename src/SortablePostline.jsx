// src/SortablePostline.jsx
import React from 'react';
import { useDroppable } from '@dnd-kit/core';

export function SortablePostline({ postline, databases, onRemoveDatabase }) {
  const { setNodeRef, isOver } = useDroppable({ id: postline.id });

  const databaseMap = databases.reduce((acc, db) => {
    acc[db.id] = db;
    return acc;
  }, {});

  return (
    <div
      ref={setNodeRef}
      className="postline"
      style={{
        width: '280px',
        background: '#fff',
        border: `2px solid ${isOver ? '#3b82f6' : '#cbd5e1'}`,
        borderRadius: '8px',
        padding: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      }}
    >
      <h3>{postline.title}</h3>
      <p>
        <small>
          Channel: {postline.channelId} | Bot: {postline.botId}
        </small>
      </p>

      {postline.attachedDatabases.length === 0 ? (
        <p className="empty" style={{ color: '#94a3b8', fontStyle: 'italic', textAlign: 'center' }}>
          Drop databases here
        </p>
      ) : (
        postline.attachedDatabases.map((item) => {
          const db = databaseMap[item.databaseId];
          return db ? (
            <div
              key={item.databaseId}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px',
                margin: '6px 0',
                background: '#f8fafc',
                borderRadius: '6px',
                fontSize: '14px',
                border: '1px solid #e2e8f0',
              }}
            >
              <span>{db.title}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveDatabase(item.databaseId);
                }}
                style={{
                  background: 'none',
                  border: '1px solid #ef4444',
                  color: '#ef4444',
                  borderRadius: '4px',
                  width: '20px',
                  height: '20px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
                aria-label="Remove database"
              >
                ✕
              </button>
            </div>
          ) : null;
        })
      )}
    </div>
  );
}