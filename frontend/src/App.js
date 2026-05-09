import React, { useState, useEffect } from "react";
import NoteCard from "./components/NoteCard";
import NoteForm from "./components/NoteForm";
import { getAllNotes, createNote, updateNote, deleteNote } from "./services/noteService";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all notes on initial mount
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllNotes();
      setNotes(data);
    } catch (err) {
      setError("Could not load notes. Make sure the backend server is running.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNote = async (noteData) => {
    await createNote(noteData);
    await fetchNotes(); // Refresh list after creating
  };

  const handleUpdateNote = async (id, noteData) => {
    await updateNote(id, noteData);
    await fetchNotes(); // Refresh list after updating
  };

  const handleDeleteNote = async (id) => {
    await deleteNote(id);
    // Optimistic UI update: remove immediately without re-fetch
    setNotes((prev) => prev.filter((note) => note._id !== id));
  };

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">📋 Employee Notes Dashboard</h1>
          <p className="app-subtitle">
            Keep track of your daily work progress
          </p>
        </div>
      </header>

      <main className="app-main">
        {/* ── Add Note Form ── */}
        <NoteForm onNoteCreated={handleCreateNote} />

        {/* ── Notes Section ── */}
        <section className="notes-section">
          <div className="notes-header">
            <h2 className="notes-title">All Notes</h2>
            <span className="notes-count">
              {notes.length} {notes.length === 1 ? "note" : "notes"}
            </span>
          </div>

          {loading && (
            <div className="status-message loading-message">
              Loading notes…
            </div>
          )}

          {error && !loading && (
            <div className="status-message error-message">
              ⚠️ {error}
              <button className="retry-btn" onClick={fetchNotes}>
                Retry
              </button>
            </div>
          )}

          {!loading && !error && notes.length === 0 && (
            <div className="status-message empty-message">
              No notes yet. Add your first note above!
            </div>
          )}

          {/* Dynamic rendering using .map() */}
          {!loading && !error && notes.length > 0 && (
            <div className="notes-grid">
              {notes.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  onDelete={handleDeleteNote}
                  onUpdate={handleUpdateNote}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
