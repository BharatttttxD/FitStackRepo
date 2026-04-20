# 🥗 Food Diary — Frontend

React frontend (pure CSS, no Tailwind) for a Food Diary app with full CRUD.

---

## Project Structure

```
src/
├── main.jsx                  # Entry point
├── App.jsx                   # Root layout + DiaryProvider
├── context/
│   └── DiaryContext.jsx      # Global state (useReducer) + CRUD actions
├── services/
│   └── diaryApi.js           # All Axios calls to your backend
├── hooks/
│   └── useGroupedEntries.js  # Groups flat entries by date
├── components/
│   ├── Navbar.jsx            # Fixed top bar
│   ├── DiaryForm.jsx         # Add / Edit form (left panel)
│   ├── DiaryList.jsx         # Grouped list with search/filter (right panel)
│   ├── EntryCard.jsx         # Single food card
│   └── DeleteConfirm.jsx     # Delete confirmation modal
└── styles/
    ├── global.css            # CSS tokens, reset, keyframes
    ├── Layout.css            # Two-column side-by-side layout
    ├── Navbar.css
    ├── DiaryForm.css
    └── DiaryList.css         # Covers EntryCard + DeleteConfirm too
```

---

## Backend API Contract

This frontend expects your backend at `http://localhost:5000` with these routes:

| Method | Route                     | Body                                       | Returns              |
|--------|---------------------------|--------------------------------------------|----------------------|
| GET    | /api/diary                | —                                          | `Entry[]`            |
| GET    | /api/diary/date/:date     | —                                          | `Entry[]`            |
| POST   | /api/diary                | `{ foodName, quantity, unit, date }`       | `Entry`              |
| PUT    | /api/diary/:id            | `{ foodName, quantity, unit, date }`       | `Entry`              |
| DELETE | /api/diary/:id            | —                                          | `{ message }`        |

### Entry schema (expected from backend)
```json
{
  "_id":       "mongo_object_id",
  "foodName":  "Chicken Rice",
  "quantity":  250,
  "unit":      "g",
  "date":      "2026-03-29T00:00:00.000Z",
  "createdAt": "2026-03-29T13:45:00.000Z",
  "updatedAt": "2026-03-29T13:45:00.000Z"
}
```

---

## Setup & Run

```bash
npm install
npm run dev        # starts on http://localhost:5173
                   # proxies /api → http://localhost:5000
```

Make sure your backend is running on port 5000 before starting the frontend.

---

## Features

- ➕ Add meals with food name, quantity, unit, date
- ✏️ Edit any entry inline (form switches to edit mode)
- 🗑️ Delete with confirmation modal
- 📅 Entries grouped by date (Today / Yesterday / full date)
- 🔍 Live search by food name
- 📆 Filter by date from dropdown
- 📊 Quick stats: today's count, total entries, days tracked
- 🌑 Dark theme with pure CSS (no Tailwind)
- 📱 Responsive — stacks on mobile
