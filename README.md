# Tasks Dashboard (Kanban Board)

A clean and minimal **tasks dashboard / mini Trello-style app** built with **React** and **Tailwind CSS**.  
The app lets you create tasks, move them between columns (`New`, `In Progress`, `Done`), edit them, and delete them.  
All data is stored in **localStorage**, so the board is preserved between page reloads.

---

## 🚀 Tech Stack

- **React** (Vite)
- **Tailwind CSS**
- **localStorage** for persistence
- JavaScript (no TypeScript)

---

## 📊 Features

- ➕ **Create tasks** with title and optional description  
- 📌 Tasks organized in three columns:
  - `New`
  - `In Progress`
  - `Done`
- ✏️ **Edit task** title/description  
- 🗑️ **Delete task**  
- 🔁 **Change status** (move task between columns)  
- 💾 **Persistent state** via `localStorage` – your tasks stay after refresh  
- 🎨 Responsive, modern UI with a light/soft color palette (different од SaaS Dashboard)

---

## 🧪 Demo



🔗 **Live Demo:** https://tasks-dashboard01.netlify.app/


---

## 🛠️ Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/NikolaLaboski/tasks-dashboard.git
cd tasks-dashboard
2️⃣ Install dependencies
bash
Copy code
npm install
3️⃣ Run the app in development mode
bash
Copy code
npm run dev
Open your browser at:

http://localhost:5173

(or the port that Vite prints in the terminal)

📦 Build for production

npm run build
npm run preview
📂 Project Structure

tasks-dashboard/
  README.md
  package.json
  vite.config.js
  index.html
  src/
    main.jsx        # React entry point
    App.jsx         # Main dashboard layout and logic
    index.css       # Tailwind + custom styles
💾 Data Model
Tasks are stored in localStorage under the key:

text
Copy code
"tasks-dashboard"
Each task looks like:


{
  "id": "uuid-or-timestamp",
  "title": "Task title",
  "description": "Optional details",
  "status": "new | in-progress | done",
  "createdAt": "2025-12-06T10:30:00.000Z"
}
🔮 Possible Improvements i should make in the near future

Drag & drop between columns

Filters by status / search by title

Due dates & priority levels

Backend API (Node + PostgreSQL) instead of localStorage

👤 Author
Nikolche Laboski
Fullstack Developer (React, Node.js, SQL)
GitHub: https://github.com/NikolaLaboski