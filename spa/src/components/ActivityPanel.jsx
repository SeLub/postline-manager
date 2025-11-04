import { mockActivity } from '../mockData'

export function ActivityPanel() {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="activity-panel">
      <h3>Recent Activity</h3>
      <div className="activity-list">
        {mockActivity.map(activity => (
          <div key={activity.id} className="activity-item">
            <div className={`activity-status ${activity.status}`}>
              {activity.status === 'published' ? '✓' : '✗'}
            </div>
            <div className="activity-content">
              <div className="activity-title">{activity.postTitle}</div>
              <div className="activity-meta">
                <span className="activity-channel">{activity.channel}</span>
                <span className="activity-date">{formatDate(activity.date)}</span>
              </div>
              <div className="activity-database">{activity.database}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}