import { Link } from '@tanstack/react-router'

export function DashboardCard({ title, items, linkTo, type }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3>
          <Link to={linkTo} className="card-title-link">
            {title}
          </Link>
        </h3>
        <span className="item-count">{items.length}</span>
      </div>
      
      <div className="card-content">
        {items.slice(0, 3).map(item => (
          <div key={item.id} className="card-item">
            <img src={item.image} alt={item.title} className="item-image" />
            <div className="item-info">
              <div className="item-title">{item.title}</div>
              <div className="item-description">{item.description}</div>
              <div className="item-meta">
                <span className="item-date">{formatDate(item.updatedAt)}</span>
                {type === 'databases' && <span className="item-posts">{item.postsCount} posts</span>}
                {type === 'postlines' && <span className={`item-status ${item.status}`}>{item.status}</span>}
                {type === 'channels' && <span className="item-subscribers">{item.subscribers} subscribers</span>}
                {type === 'bots' && <span className={`item-status ${item.status}`}>{item.status}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {items.length > 3 && (
        <div className="card-footer">
          <Link to={linkTo} className="view-all-link">
            View all {items.length} {title.toLowerCase()}
          </Link>
        </div>
      )}
    </div>
  )
}