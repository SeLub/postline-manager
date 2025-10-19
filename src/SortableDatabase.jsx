// src/SortableDatabase.jsx
import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export function SortableDatabase({ id, data }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    data,
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        cursor: 'grab',
        padding: '10px',
        margin: '6px 0',
        background: '#e2e8f0',
        borderRadius: '6px',
        fontSize: '14px',
        userSelect: 'none',
      }}
      {...attributes}
      {...listeners}
    >
      {data.title}
    </div>
  );
}