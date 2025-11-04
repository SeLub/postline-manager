import { Link, useLocation } from '@tanstack/react-router'

const menuItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'Databases', path: '/databases' },
  { name: 'Postlines', path: '/postlines' },
  { name: 'Channels', path: '/channels' },
  { name: 'Bots', path: '/bots' }
]

export function Layout({ children }) {
  const location = useLocation()

  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="logo">
          <span className="logo-icon">📋</span>
          <span className="logo-text">Postline Manager</span>
        </Link>
        <nav className="nav">
          {menuItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-btn">🌙</button>
          <button className="logout-btn">Logout</button>
        </div>
      </header>
      
      <div className="main-container">
        <main className="main-content">
          {children}
        </main>
      </div>
      
      <footer className="footer">
        <p>&copy; 2024 Postline Manager. All rights reserved.</p>
      </footer>
    </div>
  )
}