import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '../components/Layout'
import { mockBots } from '../mockData'

function BotsPage() {
  return (
    <Layout>
      <div className="page-header">
        <h1>Bots</h1>
        <div className="page-actions">
          <button className="view-toggle">📋</button>
          <button className="view-toggle active">🔲</button>
          <button className="btn-primary">+ New Bot</button>
        </div>
      </div>
      
      <div className="items-grid">
        {mockBots.map(bot => (
          <div key={bot.id} className="item-card">
            <img src={bot.image} alt={bot.title} className="item-image" />
            <div className="item-content">
              <h3 className="item-title">{bot.title}</h3>
              <p className="item-description">{bot.description}</p>
              <div className="item-meta">
                <span className={`item-status ${bot.status}`}>{bot.status}</span>
                <span className="item-token">{bot.token}</span>
                <span className="item-date">
                  Updated {new Date(bot.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="item-actions">
              <button className="btn-secondary">Edit</button>
              <button className="btn-secondary">Configure</button>
              <button className={`btn-secondary ${bot.status === 'online' ? 'stop' : 'start'}`}>
                {bot.status === 'online' ? 'Stop' : 'Start'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}

export const Route = createFileRoute('/bots')({
  component: BotsPage,
})