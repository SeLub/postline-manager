// src/App.jsx
import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  useDroppable,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';

import { SortablePostline } from './SortablePostline';
import { SortableDatabase } from './SortableDatabase';
import { generateMockData } from './mockData';

const { databases: initialDatabases, postlines: initialPostlines } = generateMockData();

export default function App() {
  const [postlines, setPostlines] = useState(initialPostlines);
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(useSensor(PointerSensor));

  const databaseMap = initialDatabases.reduce((acc, db) => {
    acc[db.id] = db;
    return acc;
  }, {});

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = () => {
    // Optional: add visual feedback, but no logic needed
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // Only handle known databases
    if (!databaseMap[activeId]) return;

    // Check if dropped over a postline
    const targetPostline = postlines.find(p => p.id === overId);
    if (!targetPostline) return;

    // Prevent duplicate attachment
    const alreadyAttached = targetPostline.attachedDatabases.some(
      item => item.databaseId === activeId
    );
    if (alreadyAttached) return;

    // Attach database to postline
    setPostlines(prev =>
      prev.map(p =>
        p.id === overId
          ? {
              ...p,
              attachedDatabases: [
                ...p.attachedDatabases,
                { databaseId: activeId, schedule: 'Daily @ 9AM' },
              ],
            }
          : p
      )
    );
  };

  // Make Library a droppable (for visual consistency, though not used for drops)
  const { setNodeRef: libraryRef } = useDroppable({ id: 'library' });

  return (
    <div className="app">
      <h1>Postline Manager</h1>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div style={{ display: 'flex', gap: '20px', padding: '20px', flexWrap: 'wrap' }}>
          {/* Available Databases — ONLY draggable source */}
          <div
            ref={libraryRef}
            className="postline library"
            style={{
              backgroundColor: '#f1f5f9',
              border: '2px dashed #94a3b8',
              borderRadius: '8px',
              padding: '12px',
              width: '280px',
            }}
          >
            <h3>Available Databases</h3>
            <SortableContext items={initialDatabases.map(db => db.id)} strategy={verticalListSortingStrategy}>
              {initialDatabases.map(db => (
                <SortableDatabase key={db.id} id={db.id} data={db} />
              ))}
            </SortableContext>
          </div>

          {/* Postlines */}
          {postlines.map(postline => (
            <SortablePostline
              key={postline.id}
              postline={postline}
              databases={initialDatabases}
              onRemoveDatabase={(databaseId) => {
                setPostlines(prev =>
                  prev.map(p =>
                    p.id === postline.id
                      ? {
                          ...p,
                          attachedDatabases: p.attachedDatabases.filter(
                            item => item.databaseId !== databaseId
                          ),
                        }
                      : p
                  )
                );
              }}
            />
          ))}
        </div>

        <DragOverlay>
          {activeId && databaseMap[activeId] && (
            <div className="database-card dragging" style={{
              padding: '10px',
              background: '#e2e8f0',
              borderRadius: '6px',
              fontSize: '14px',
              maxWidth: '200px',
            }}>
              {databaseMap[activeId].title}
            </div>
          )}
        </DragOverlay>
      </DndContext>
    </div>
  );
}