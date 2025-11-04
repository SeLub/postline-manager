import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '../components/Layout'
import { mockChannels } from '../mockData'

function ChannelsPage() {
  return (
    <Layout>
      <div className="page-header">
        <h1>Channels</h1>
        <div className="page-actions">
          <button className="view-toggle">📋</button>
          <button className="view-toggle active">🔲</button>
          <button className="btn-primary">+ New Channel</button>
        </div>
      </div>
      
      <div className="items-grid">
        {mockChannels.map(channel => (
          <div key={channel.id} className="item-card">
            <img src={channel.image} alt={channel.title} className="item-image" />
            <div className="item-content">
              <h3 className="item-title">{channel.title}</h3>
              <p className="item-description">{channel.description}</p>
              <div className="item-meta">
                <span className="item-subscribers">{channel.subscribers.toLocaleString()} subscribers</span>
                <span className="item-platform">{channel.platform}</span>
                <span className="item-date">
                  Updated {new Date(channel.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="item-actions">
              <button className="btn-secondary">Edit</button>
              <button className="btn-secondary">Analytics</button>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}

export const Route = createFileRoute('/channels')({
  component: ChannelsPage,
})