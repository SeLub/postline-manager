// Mock data for the dashboard
export const mockDatabases = [
  {
    id: 'db1',
    title: 'Tech News Database',
    description: 'Latest technology news and updates',
    image: 'https://via.placeholder.com/150x100/4F46E5/white?text=Tech',
    updatedAt: '2024-11-03T10:30:00Z',
    postsCount: 245
  },
  {
    id: 'db2',
    title: 'Marketing Tips',
    description: 'Digital marketing strategies and tips',
    image: 'https://via.placeholder.com/150x100/059669/white?text=Marketing',
    updatedAt: '2024-11-02T15:45:00Z',
    postsCount: 128
  },
  {
    id: 'db3',
    title: 'Health & Wellness',
    description: 'Health tips and wellness content',
    image: 'https://via.placeholder.com/150x100/DC2626/white?text=Health',
    updatedAt: '2024-11-01T09:15:00Z',
    postsCount: 89
  }
];

export const mockPostlines = [
  {
    id: 'pl1',
    title: 'Daily Tech Updates',
    description: 'Automated tech news posting',
    image: 'https://via.placeholder.com/150x100/7C3AED/white?text=Daily',
    updatedAt: '2024-11-03T08:00:00Z',
    status: 'active',
    schedule: 'Daily at 9:00 AM'
  },
  {
    id: 'pl2',
    title: 'Weekly Marketing Digest',
    description: 'Weekly marketing insights compilation',
    image: 'https://via.placeholder.com/150x100/EA580C/white?text=Weekly',
    updatedAt: '2024-11-02T12:30:00Z',
    status: 'paused',
    schedule: 'Weekly on Monday'
  }
];

export const mockChannels = [
  {
    id: 'ch1',
    title: '@TechNewsChannel',
    description: 'Technology news and updates channel',
    image: 'https://via.placeholder.com/150x100/1D4ED8/white?text=@Tech',
    updatedAt: '2024-11-03T11:00:00Z',
    subscribers: 15420,
    platform: 'Telegram'
  },
  {
    id: 'ch2',
    title: '@MarketingPro',
    description: 'Professional marketing insights',
    image: 'https://via.placeholder.com/150x100/059669/white?text=@Mkt',
    updatedAt: '2024-11-02T16:20:00Z',
    subscribers: 8930,
    platform: 'Telegram'
  }
];

export const mockBots = [
  {
    id: 'bot1',
    title: 'TechBot',
    description: 'Automated tech content publisher',
    image: 'https://via.placeholder.com/150x100/6366F1/white?text=Bot1',
    updatedAt: '2024-11-03T09:45:00Z',
    status: 'online',
    token: '@TechNewsBot'
  },
  {
    id: 'bot2',
    title: 'MarketingBot',
    description: 'Marketing content automation bot',
    image: 'https://via.placeholder.com/150x100/10B981/white?text=Bot2',
    updatedAt: '2024-11-02T14:10:00Z',
    status: 'offline',
    token: '@MarketingProBot'
  }
];

export const mockActivity = [
  {
    id: 'act1',
    date: '2024-11-03T10:30:00Z',
    channel: '@TechNewsChannel',
    database: 'Tech News Database',
    postTitle: 'AI Revolution in 2024',
    status: 'published'
  },
  {
    id: 'act2',
    date: '2024-11-03T09:15:00Z',
    channel: '@MarketingPro',
    database: 'Marketing Tips',
    postTitle: 'Social Media Trends',
    status: 'published'
  },
  {
    id: 'act3',
    date: '2024-11-03T08:00:00Z',
    channel: '@TechNewsChannel',
    database: 'Tech News Database',
    postTitle: 'Blockchain Updates',
    status: 'failed'
  }
];