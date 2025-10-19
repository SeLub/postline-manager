// src/mockData.js

// Helper to generate random schedule strings
function generateRandomSchedule() {
  const frequencies = ['Hourly', 'Daily', 'Weekly', 'Bi-weekly', 'Monthly'];
  const times = ['6AM', '8AM', '9AM', '12PM', '2PM', '5PM', '7PM', '10PM'];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const freq = frequencies[Math.floor(Math.random() * frequencies.length)];

  if (freq === 'Hourly') {
    return 'Hourly';
  } else if (freq === 'Daily') {
    const time = times[Math.floor(Math.random() * times.length)];
    return `Daily @ ${time}`;
  } else if (freq === 'Weekly') {
    const day = days[Math.floor(Math.random() * days.length)];
    const time = times[Math.floor(Math.random() * times.length)];
    return `Weekly @ ${day} ${time}`;
  } else {
    return `${freq} schedule`;
  }
}

// Generate N databases
export function generateDatabases(count = 6) {
  return Array.from({ length: count }, (_, i) => ({
    id: `db-${i + 1}`,
    title: `Database ${i + 1}`,
  }));
}

// Generate N postlines with optional pre-attached databases
export function generatePostlines(count = 3, databases = []) {
  const botNames = [
    'TechNewsBot',
    'MemeMasterBot',
    'CryptoAlertBot',
    'WeatherWatcherBot',
    'SportsFlashBot',
    'DealsHunterBot',
  ];

  const channels = [
    '@tech_news',
    '@funny_memes',
    '@crypto_alerts',
    '@weather_now',
    '@sports_live',
    '@daily_deals',
  ];

  return Array.from({ length: count }, (_, i) => {
    const baseId = i + 1;
    const botName = botNames[i] || `Bot${baseId}`;
    const channel = channels[i] || `@channel${baseId}`;

    // Randomly attach 0–3 databases (from available list)
    const shuffled = [...databases].sort(() => 0.5 - Math.random());
    const numToAttach = Math.floor(Math.random() * 3); // 0 to 2
    const attachedDatabases = shuffled
      .slice(0, numToAttach)
      .map((db) => ({
        databaseId: db.id,
        schedule: generateRandomSchedule(),
      }));

    return {
      id: `postline-${baseId}`,
      title: `${botName} Postline`,
      channelId: channel,
      botId: `bot${100 + baseId}`,
      attachedDatabases,
    };
  });
}

// Generate full mock dataset
export function generateMockData() {
  const databases = generateDatabases(8); // 8 databases
  const postlines = generatePostlines(4, databases); // 4 postlines

  return { databases, postlines };
}