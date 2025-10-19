# Postline Manager

A drag-and-drop UI for composing **Postlines** (Telegram bot publishing configurations) from shared **Databases** of content. Built with **React**, **Vite**, and **dnd-kit**.

Inspired by Trello, this tool lets you:
- Maintain a library of content databases (e.g., "Astrology Tips", "History Facts")
- Assign databases to Postlines (bot/channel configurations)
- Each Postline can combine multiple databases with custom schedules
- Easily reconfigure by dragging and removing

> 📌 **Note**: This is a frontend-only prototype. Backend integration (database storage, scheduling, Telegram bot API) is not included.

---

## ✨ Features

- **Shared Databases**: Databases are global resources — attaching to one Postline doesn’t remove them from the library.
- **Drag-to-Attach**: Drag any database from the "Available Databases" list onto a Postline to add it.
- **Remove with ✕**: Click the close button to detach a database from a specific Postline.
- **Reusability**: The same database can be used in multiple Postlines.
- **Responsive Layout**: Works in both narrow (mobile) and wide (desktop) views.

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm or pnpm

### Installation

```bash
git clone https://github.com/your-username/postline-manager.git
cd postline-manager
npm install
npm run dev
```

🛠️ Tech Stack 
    Framework: React 18+
    Bundler: Vite
    Drag-and-Drop: dnd-kit 
    Styling: Plain CSS (minimal, inline styles for simplicity)
    Mock Data: Generated at runtime for demo purposes
     
📂 Project Structure

src/
├── App.jsx              # Main application component
├── SortableDatabase.jsx # Draggable database card (library only)
├── SortablePostline.jsx # Postline container with remove button
├── mockData.js          # Generates sample databases and postlines
└── main.jsx             # Entry point

🧪 How It Works 

    Databases represent collections of posts (e.g., themed content).
    Postlines represent Telegram bots that publish to specific channels.
    Each Postline can reference multiple databases, each with its own schedule (placeholder in this demo).
    The UI ensures:
        Databases are never "moved" — only referenced.
        Dragging always originates from the Available Databases panel.
        No duplicate attachments within the same Postline.
         
🤝 Future Improvements 

    Edit schedule per database in a Postline
    Persist state to localStorage or backend
    Add search/filter in Available Databases
    Support reordering databases within a Postline
    Dark mode toggle
     