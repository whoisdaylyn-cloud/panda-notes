import React from 'react';
import '../styles/NotesList.css';
import { FiPin } from 'react-icons/fi';

function NotesList({ notes, selectedNote, onSelectNote, loading }) {
  if (loading) {
    return <div className="notes-list"><p>Loading notes...</p></div>;
  }

  if (notes.length === 0) {
    return <div className="notes-list"><p>No notes yet. Create one!</p></div>;
  }

  const pinnedNotes = notes.filter(note => note.isPinned);
  const unpinnedNotes = notes.filter(note => !note.isPinned);

  return (
    <div className="notes-list">
      {pinnedNotes.length > 0 && (
        <div className="notes-group">
          <h3 className="group-title">📌 Pinned</h3>
          {pinnedNotes.map(note => (
            <div
              key={note._id}
              className={`note-item ${selectedNote?._id === note._id ? 'active' : ''}`}
              onClick={() => onSelectNote(note)}
            >
              <h4>{note.title}</h4>
              <p>{note.content.substring(0, 50)}...</p>
              <div className="note-meta">
                <span>{new Date(note.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {unpinnedNotes.length > 0 && (
        <div className="notes-group">
          {pinnedNotes.length > 0 && <h3 className="group-title">📝 All Notes</h3>}
          {unpinnedNotes.map(note => (
            <div
              key={note._id}
              className={`note-item ${selectedNote?._id === note._id ? 'active' : ''}`}
              onClick={() => onSelectNote(note)}
            >
              <h4>{note.title}</h4>
              <p>{note.content.substring(0, 50)}...</p>
              <div className="note-meta">
                <span>{new Date(note.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotesList;
