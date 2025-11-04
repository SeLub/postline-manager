import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '../components/Layout'
import { mockDatabases } from '../mockData'

function DatabasesPage() {
  return (
    <Layout>
      <div className="page-header">
        <h1>Databases</h1>
        <div className="page-actions">
          <button className="view-toggle">📋</button>
          <button className="view-toggle active">🔲</button>
          <button className="btn-primary">+ New Database</button>
        </div>
      </div>
      
      <div className="items-grid">
        {mockDatabases.map(database => (
          <div key={database.id} className="item-card">
            <img src={database.image} alt={database.title} className="item-image" />
            <div className="item-content">
              <h3 className="item-title">{database.title}</h3>
              <p className="item-description">{database.description}</p>
              <div className="item-meta">
                <span className="item-posts">{database.postsCount} posts</span>
                <span className="item-date">
                  Updated {new Date(database.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="item-actions">
              <button className="btn-secondary">Edit</button>
              <button className="btn-secondary">Posts</button>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}

export const Route = createFileRoute('/databases')({
  component: DatabasesPage,
})