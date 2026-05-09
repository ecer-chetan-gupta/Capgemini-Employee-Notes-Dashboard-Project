# 📋 Employee Notes Dashboard

A full-stack Employee Notes application with a Node.js/Express backend, MongoDB database, and React.js frontend.

## Project Structure

```
employee-notes/
├── backend/
│   ├── models/
│   │   └── Note.js          # Mongoose schema
│   ├── routes/
│   │   └── notes.js         # All CRUD routes
│   ├── .env                 # Environment variables
│   ├── package.json
│   └── server.js            # Express app entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── NoteCard.js  # Individual note card (view + edit)
    │   │   └── NoteForm.js  # Add note form
    │   ├── services/
    │   │   └── noteService.js  # Axios API calls
    │   ├── App.js           # Root component
    │   ├── App.css          # Global styles
    │   └── index.js         # React entry point
    └── package.json
```

## Prerequisites

- **Node.js** v16+ and npm
- **MongoDB** running locally on port 27017

## Setup & Run

### 1. Start MongoDB

Make sure MongoDB is running on your machine:
```bash
# macOS (Homebrew)
brew services start mongodb-community

# Ubuntu/Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

### 2. Backend Setup

```bash
cd backend
npm install
npm start
```

The server starts at **http://localhost:5000**

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The React app opens at **http://localhost:3000**

---

## API Reference

### Create Note
```
POST /api/notes
Content-Type: application/json

{
  "title": "Completed React Practice",
  "description": "Learned useEffect and API integration"
}

Response 201:
{ "message": "Note created successfully" }
```

### Fetch All Notes
```
GET /api/notes

Response 200:
[
  {
    "_id": "6612ab45...",
    "title": "Completed React Practice",
    "description": "Learned useEffect and API integration",
    "createdAt": "2026-05-08T10:30:00.000Z"
  }
]
```

### Update Note
```
PUT /api/notes/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description"
}

Response 200:
{ "message": "Note updated successfully", "note": { ... } }
```

### Delete Note
```
DELETE /api/notes/:id

Response 200:
{ "message": "Note deleted successfully" }
```

---

## Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Backend  | Node.js, Express.js     |
| Database | MongoDB, Mongoose       |
| Frontend | React.js, Axios         |
| Styling  | CSS (responsive grid)   |

## Features

- ✅ Create notes with title + description
- ✅ View all notes as individual cards
- ✅ Edit existing notes inline
- ✅ Delete notes with confirmation
- ✅ Responsive grid layout
- ✅ Loading, error, and empty states
- ✅ Date formatted as "08 May 2026"
- ✅ CORS enabled for cross-origin requests
