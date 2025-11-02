// src/DraggableDatabase.jsx
import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

export function DraggableDatabase({ id, data }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    data,
  });

  const style = {
    opacity: isDragging ? 0.8 : 1,
    cursor: 'grab',
    padding: '10px',
    margin: '6px 0',
    background: '#e2e8f0',
    borderRadius: '6px',
    fontSize: '14px',
    userSelect: 'none',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
    >
      {data.title}
    </div>
  );
}