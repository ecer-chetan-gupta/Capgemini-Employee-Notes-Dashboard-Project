import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Fetch all notes
export const getAllNotes = async () => {
  const response = await api.get("/notes");
  return response.data;
};

// Create a new note
export const createNote = async (noteData) => {
  const response = await api.post("/notes", noteData);
  return response.data;
};

// Update an existing note
export const updateNote = async (id, noteData) => {
  const response = await api.put(`/notes/${id}`, noteData);
  return response.data;
};

// Delete a note
export const deleteNote = async (id) => {
  const response = await api.delete(`/notes/${id}`);
  return response.data;
};
