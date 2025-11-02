// src/App.jsx
import React, { useState, useEffect } from 'react';
import {
  DndContext,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  useDroppable,
} from '@dnd-kit/core';
import './App.css';

import { SortablePostline } from './SortablePostline';
import { DraggableDatabase } from './DraggableDatabase';
import { generateMockData } from './mockData';

const { databases: initialDatabases, postlines: initialPostlines } = generateMockData();

export default function App() {
  const [postlines, setPostlines] = useState(initialPostlines);
  const [activeId, setActiveId] = useState(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [showRegister, setShowRegister] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : 'light-mode';
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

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



  const handleLogin = async (e) => {
    e.preventDefault();
    // Mock login - replace with actual API call
    if (username && password) {
      setIsAuthorized(true);
    } else {
      alert('Please enter username and password');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      alert('Password must contain at least 6 characters');
      return;
    }
    // Mock registration - replace with actual API call
    alert('Registration successful! You can now log in.');
    setShowRegister(false);
    setPassword('');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const clearHistory = () => {
    setPostlines(initialPostlines);
  };

  if (!isAuthorized) {
    return (
      <div className="App">
        <div className="main-content">
          <div className="login-container">
            <h1>Postline Manager</h1>
            
            {!showRegister ? (
              <>
                <form onSubmit={handleLogin} className="login-form">
                  <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button type="submit">Login</button>
                </form>
                <p className="toggle-form">
                  No account?{' '}
                  <span onClick={() => setShowRegister(true)}>
                    Register
                  </span>
                </p>
              </>
            ) : (
              <>
                <form onSubmit={handleRegister} className="login-form">
                  <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    minLength="3"
                  />
                  <input
                    type="password"
                    placeholder="Password (minimum 6 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength="6"
                  />
                  <button type="submit">Register</button>
                </form>
                <p className="toggle-form">
                  Already have an account?{' '}
                  <span onClick={() => setShowRegister(false)}>
                    Login
                  </span>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <div className="app-header">
        <div className="logo">
          <span className="logo-icon">📋</span>
          <span className="logo-text">Postline Manager</span>
        </div>
        <div className="header-buttons">
          <button onClick={clearHistory} className="icon-btn" title="Refresh">
            ↻
          </button>
          <button onClick={toggleDarkMode} className="icon-btn" title="Toggle Dark Mode">
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button onClick={() => setIsAuthorized(false)} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
      <div className="main-content">
        <div className="app">
          <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div style={{ display: 'flex', gap: '20px', padding: '20px', flexWrap: 'wrap' }}>
          {/* Available Databases — ONLY draggable source */}
          <div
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
            {initialDatabases.map(db => (
              <DraggableDatabase key={db.id} id={db.id} data={db} />
            ))}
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

            <DragOverlay dropAnimation={null}>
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
      </div>
    </div>
  );
}