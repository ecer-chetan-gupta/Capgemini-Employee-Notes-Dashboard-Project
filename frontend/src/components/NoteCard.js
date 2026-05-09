import React, { useState } from "react";

// Format date to readable string e.g. "08 May 2026"
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function NoteCard({ note, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editDescription, setEditDescription] = useState(note.description);
  const [loading, setLoading] = useState(false);

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editTitle.trim() || !editDescription.trim()) return;
    setLoading(true);
    try {
      await onUpdate(note._id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      });
      setIsEditing(false);
    } catch (err) {
      console.error("Update failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    setLoading(true);
    try {
      await onDelete(note._id);
    } catch (err) {
      console.error("Delete failed:", err);
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(note.title);
    setEditDescription(note.description);
    setIsEditing(false);
  };

  return (
    <div className="note-card">
      {isEditing ? (
        // ── Edit Mode ─────────────────────────────────────────────
        <form className="edit-form" onSubmit={handleUpdateSubmit}>
          <input
            className="edit-input"
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Note title"
            required
          />
          <textarea
            className="edit-textarea"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Note description"
            rows={4}
            required
          />
          <div className="card-actions">
            <button
              type="submit"
              className="btn btn-save"
              disabled={loading}
            >
              {loading ? "Saving…" : "Save"}
            </button>
            <button
              type="button"
              className="btn btn-cancel"
              onClick={handleCancelEdit}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        // ── View Mode ─────────────────────────────────────────────
        <>
          <h3 className="note-title">{note.title}</h3>
          <p className="note-description">{note.description}</p>
          <div className="note-footer">
            <span className="note-date">
              Created At: {formatDate(note.createdAt)}
            </span>
            <div className="card-actions">
              <button
                className="btn btn-edit"
                onClick={() => setIsEditing(true)}
                disabled={loading}
              >
                ✏️ Edit
              </button>
              <button
                className="btn btn-delete"
                onClick={handleDeleteClick}
                disabled={loading}
              >
                {loading ? "…" : "🗑️ Delete"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default NoteCard;
