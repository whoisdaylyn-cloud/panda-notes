import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import NotesList from '../components/NotesList';
import NoteEditor from '../components/NoteEditor';
import SearchBar from '../components/SearchBar';
import '../styles/Dashboard.css';
import { FiLogOut, FiMoon, FiSun } from 'react-icons/fi';

function Dashboard({ token, onLogout, darkMode, setDarkMode }) {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/notes', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotes(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch notes:', err);
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      try {
        const response = await axios.get(`http://localhost:5000/api/notes/search/${query}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setNotes(response.data);
      } catch (err) {
        console.error('Search failed:', err);
      }
    } else {
      fetchNotes();
    }
  };

  const handleCreateNote = async () => {
    try {
      const response = await axios.post(
        'http://localhost:5000/api/notes',
        { title: 'Untitled Note', content: '' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSelectedNote(response.data);
      setNotes([response.data, ...notes]);
    } catch (err) {
      console.error('Failed to create note:', err);
    }
  };

  const handleSaveNote = async (updatedNote) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/notes/${updatedNote._id}`,
        updatedNote,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSelectedNote(response.data);
      const updatedNotes = notes.map(note => note._id === response.data._id ? response.data : note);
      setNotes(updatedNotes);
    } catch (err) {
      console.error('Failed to save note:', err);
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await axios.delete(`http://localhost:5000/api/notes/${noteId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setNotes(notes.filter(note => note._id !== noteId));
        if (selectedNote?._id === noteId) {
          setSelectedNote(null);
        }
      } catch (err) {
        console.error('Failed to delete note:', err);
      }
    }
  };

  const handleLogoutClick = () => {
    onLogout();
    navigate('/login');
  };

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>🐼 Panda Notes</h1>
        <div className="header-actions">
          <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
          <button className="logout-btn" onClick={handleLogoutClick}>
            <FiLogOut /> Logout
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="sidebar">
          <button className="create-note-btn" onClick={handleCreateNote}>
            + New Note
          </button>
          <SearchBar onSearch={handleSearch} />
          <NotesList
            notes={filteredNotes}
            selectedNote={selectedNote}
            onSelectNote={setSelectedNote}
            loading={loading}
          />
        </div>

        <div className="editor-section">
          {selectedNote ? (
            <NoteEditor
              note={selectedNote}
              onSave={handleSaveNote}
              onDelete={handleDeleteNote}
            />
          ) : (
            <div className="empty-state">
              <h2>No note selected</h2>
              <p>Create a new note or select one from the list</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
