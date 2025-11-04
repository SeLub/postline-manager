import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  DndContext,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  useDraggable,
  useDroppable,
} from '@dnd-kit/core'
import { Layout } from '../components/Layout'
import { mockPostlines, mockDatabases, mockChannels } from '../mockData'

function DraggableItem({ id, data, type }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    data: { ...data, type },
  })

  const bgColor = type === 'database' ? '#e2e8f0' : '#f0f9ff'
  const borderColor = type === 'database' ? '#cbd5e1' : '#0ea5e9'

  return (
    <div
      ref={setNodeRef}
      style={{
        opacity: isDragging ? 0.8 : 1,
        cursor: 'grab',
        padding: '10px',
        margin: '6px 0',
        background: bgColor,
        borderRadius: '6px',
        fontSize: '14px',
        userSelect: 'none',
        border: `1px solid ${borderColor}`,
      }}
      {...attributes}
      {...listeners}
    >
      {data.title}
    </div>
  )
}

function DroppablePostline({ postline, onDrop }) {
  const { setNodeRef, isOver } = useDroppable({ id: postline.id })

  return (
    <div
      ref={setNodeRef}
      className="item-card"
      style={{
        border: `2px solid ${isOver ? '#3b82f6' : '#e2e8f0'}`,
      }}
    >
      <img src={postline.image} alt={postline.title} className="item-image" />
      <div className="item-content">
        <h3 className="item-title">{postline.title}</h3>
        <p className="item-description">{postline.description}</p>
        <div className="item-meta">
          <span className={`item-status ${postline.status}`}>{postline.status}</span>
          <span className="item-date">
            Updated {new Date(postline.updatedAt).toLocaleDateString()}
          </span>
        </div>
        <div className="item-schedule">{postline.schedule}</div>
      </div>
      <div className="item-actions">
        <button className="btn-secondary">Edit</button>
        <button className="btn-secondary">Configure</button>
      </div>
    </div>
  )
}

function PostlinesPage() {
  const [activeId, setActiveId] = useState(null)
  const sensors = useSensors(useSensor(PointerSensor))

  const handleDragStart = (event) => {
    setActiveId(event.active.id)
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    setActiveId(null)

    if (!over) return

    console.log(`Dropped database ${active.id} on postline ${over.id}`)
    // Here you would update the postline with the attached database
  }

  return (
    <Layout>
      <div className="page-header">
        <h1>Postlines</h1>
        <div className="page-actions">
          <button className="view-toggle">📋</button>
          <button className="view-toggle active">🔲</button>
          <button className="btn-primary">+ New Postline</button>
        </div>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="postlines-layout">
          <div className="resources-sidebar">
            <div className="sidebar-section">
              <h3>Available Databases</h3>
              <div className="resources-list">
                {mockDatabases.map(db => (
                  <DraggableItem key={`db-${db.id}`} id={`db-${db.id}`} data={db} type="database" />
                ))}
              </div>
            </div>
            
            <div className="sidebar-section">
              <h3>Available Channels</h3>
              <div className="resources-list">
                {mockChannels.map(channel => (
                  <DraggableItem key={`ch-${channel.id}`} id={`ch-${channel.id}`} data={channel} type="channel" />
                ))}
              </div>
            </div>
          </div>

          <div className="items-grid">
            {mockPostlines.map(postline => (
              <DroppablePostline
                key={postline.id}
                postline={postline}
                onDrop={() => {}}
              />
            ))}
          </div>
        </div>

        <DragOverlay dropAnimation={null}>
          {activeId && (
            <div style={{
              padding: '10px',
              background: activeId?.startsWith('db-') ? '#e2e8f0' : '#f0f9ff',
              borderRadius: '6px',
              fontSize: '14px',
              maxWidth: '200px',
            }}>
              {activeId?.startsWith('db-') 
                ? mockDatabases.find(db => `db-${db.id}` === activeId)?.title
                : mockChannels.find(ch => `ch-${ch.id}` === activeId)?.title
              }
            </div>
          )}
        </DragOverlay>
      </DndContext>
    </Layout>
  )
}

export const Route = createFileRoute('/postlines')({
  component: PostlinesPage,
})