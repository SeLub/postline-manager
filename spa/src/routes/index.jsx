import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '../components/Layout'
import { DashboardCard } from '../components/DashboardCard'
import { ActivityPanel } from '../components/ActivityPanel'
import { mockDatabases, mockPostlines, mockChannels, mockBots } from '../mockData'

function Dashboard() {
  return (
    <Layout>
      <div className="dashboard">
        <div className="dashboard-main">
          <div className="dashboard-grid">
            <DashboardCard
              title="Databases"
              items={mockDatabases}
              linkTo="/databases"
              type="databases"
            />
            <DashboardCard
              title="Postlines"
              items={mockPostlines}
              linkTo="/postlines"
              type="postlines"
            />
            <DashboardCard
              title="Channels"
              items={mockChannels}
              linkTo="/channels"
              type="channels"
            />
            <DashboardCard
              title="Bots"
              items={mockBots}
              linkTo="/bots"
              type="bots"
            />
          </div>
        </div>
        
        <div className="dashboard-sidebar">
          <ActivityPanel />
        </div>
      </div>
    </Layout>
  )
}

export const Route = createFileRoute('/')({
  component: Dashboard,
})